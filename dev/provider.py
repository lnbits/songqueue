"""In-memory Spotify provider. No external traffic or credentials."""
from contextlib import asynccontextmanager
from urllib.parse import parse_qs
import json
import secrets

import httpx

def fixture():
    from lnbits.core.wasm_ext.client import http
    from base64 import b64decode

    credentials = {k:secrets.token_hex(18) for k in ("secret","refresh","access","rotated","code")}
    played = []
    grants = []
    track = lambda name: dict(name=name,id=name,type="track",album=dict(name="Session",images=[dict(url="")]),artists=[dict(name="Trio")])
    device = dict(id="Studio",name="Studio")
    def provider(req,original=False):
        url = req.url
        path = url.path
        answer = lambda data,status=200:httpx.Response(status,json=data,request=req)
        if url.host=="accounts.spotify.com":
            assert req.method=="POST" and path=="/api/token"
            assert b64decode(req.headers["Authorization"].split()[1]).decode()=="unit:"+credentials["secret"]
            form=parse_qs(req.content.decode())
            grants.append(form["grant_type"][0])
            if grants[-1]=="authorization_code":
                assert form["code"]==[credentials["code"]]
                assert form["redirect_uri"][0].startswith("http://127.0.0.1:")
                return answer(dict(access_token=credentials["access"],refresh_token=credentials["refresh"]))
            assert form["refresh_token"]==[credentials["refresh"]]
            return answer(dict(access_token=credentials["rotated"]))
        if url.host=="i.scdn.co":
            from pathlib import Path
            assert "authorization" not in req.headers
            return httpx.Response(200,content=Path("docs/assets/header.jpg").read_bytes(),request=req)
        assert url.host=="api.spotify.com"
        if not original and req.headers["authorization"]=="Bearer "+credentials["access"]:
            return answer({},401)
        if not original:
            assert req.headers["authorization"]=="Bearer "+credentials["rotated"]
        if path=="/v1/me/player/devices":
            return answer(dict(devices=[device,dict(id="Private",name="Blocked",is_restricted=True)]))
        if path=="/v1/me/playlists":
            if url.params["offset"]=="0":
                return answer(dict(items=[dict(id="Jazz",name="Jazz")],next="https://elsewhere.invalid"))
            return answer(dict(items=[dict(id="Folk",name="Folk")],next=None))
        if path.startswith("/v1/playlists/Jazz/"):
            if original:
                return answer(dict(items=[dict(track=track(k)) for k in ["Blue","Green","Gold"]],next=None))
            if url.params["offset"]=="0":
                return answer(dict(items=[dict(item=track("Blue")),dict(item=None)],next="https://elsewhere.invalid"))
            return answer(dict(items=[dict(item=track(k)) for k in ["Green","Gold"]],next=None))
        if path=="/v1/me/player":
            return answer(dict(is_playing=bool(played),device=device))
        if path=="/v1/me/player/queue" and req.method=="GET":
            return answer(dict(currently_playing=track("Silver"),queue=[track("Green"),track("Blue"),track("Blue")]))
        assert url.params["device_id"]=="Studio"
        if req.method=="PUT":
            assert path=="/v1/me/player/play"
            played.extend(json.loads(req.content)["uris"])
        else:
            assert req.method=="POST" and path=="/v1/me/player/queue"
            played.append(url.params["uri"])
        if played[-1]=="spotify:track:Gold":
            raise httpx.ReadTimeout("Lost provider reply",request=req)
        return httpx.Response(204,request=req)

    @asynccontextmanager
    async def stream(self,method,url,*,headers,content):
        yield provider(httpx.Request(method,url,headers=headers,content=content))

    class FixtureClient(http.SafeHttpClient):
        pass
    FixtureClient.stream=stream
    http.SafeHttpClient=FixtureClient
    send=httpx.AsyncClient.send
    async def send_local(self,request,*args,**kwargs):
        if request.url.host in ("api.spotify.com","accounts.spotify.com"):
            return provider(request,True)
        return await send(self,request,*args,**kwargs)
    httpx.AsyncClient.send=send_local
    return credentials,played,grants
