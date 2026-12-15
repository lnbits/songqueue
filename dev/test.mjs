import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'

const {
  BASE_URL: base,
  ADMIN_TOKEN: owner,
  LNBITS_CORE_PATH: core,
  CREDENTIALS
} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
const credentials=JSON.parse(CREDENTIALS)
const endpoint = '/api/v1/ext/songqueue'
async function http(
  path,
  method = 'GET',
  body,
  token = owner,
  key = null,
  expected = 200
) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  const raw = await res.text()
  if (path.startsWith(endpoint)) for(const secret of Object.values(credentials))assert.ok(!raw.includes(secret))
  assert.ok(
    expected === 200 ? res.ok : res.status === expected,
    method+' '+path.split('?')[0]+' '+res.status
  )
  return raw ? JSON.parse(raw) : null
}
const call = (path, method, body, token, expected) =>
  http(endpoint + path, method, body, token, null, expected)
const password = randomUUID()
await http('/users/api/v1/user', 'POST', {
  username: 'visitor',
  password,
  password_repeat: password
})
const {access_token: visitor} = await http(
  '/api/v1/auth',
  'POST',
  {username: 'visitor', password},
  null
)
await http('/api/v1/extension/songqueue/enable', 'PUT', undefined, visitor)
const guestWallet = (await http('/api/v1/auth', 'GET', undefined, visitor))
  .wallets[0]
await http('/users/api/v1/balance', 'PUT', {id: guestWallet.id, amount: 5000})
const pay = bolt11 =>
  http(
    '/api/v1/payments',
    'POST',
    {out: true, bolt11},
    null,
    guestWallet.adminkey
  )
const wallet = (await call('/wallets'))[0].value
const params={title:'Studio Jazz',client:'unit',secret:credentials.secret,price:42,wallet}
const create=await call('/boxes','POST',params)
const id=create.id
const path='/boxes/'+id
const pub='/jb/'+id
const get=p=>call(p,'GET',undefined,null)
assert.deepEqual(await call('/boxes','GET',undefined,visitor),[])
await call('/boxes','POST',params,visitor,400)
await call(path,'DELETE',undefined,visitor,400)
const grant=await call(path+'/authorize','POST',{origin:base})
const url=new URL(grant.url)
assert.equal(url.origin,'https://accounts.spotify.com')
assert.equal(url.searchParams.get('redirect_uri'),grant.callback)
const cb='/spotify/cb/'+id+'?code='+credentials.code+'&state='
await call(cb+'wrong','GET',undefined,null,400)
const valid=cb+url.searchParams.get('state')
await get(valid)
await call(valid,'GET',undefined,null,400)
const options=await call(path+'/options')
assert.equal(options.devices.length,1)
assert.equal(options.playlists.length,2)
const config={device:'Studio',playlists:['Jazz']}
await call(path,'PUT',{...config,playlists:['Secret']},owner,400)
await call(path,'PUT',config)
assert.equal((await get(pub)).connected,true)
assert.equal((await get(pub)).wallet,undefined)
assert.ok((await get('/jb/cover/'+id+'/'+'a'.repeat(40))).src.startsWith('data:image/jpeg;base64,/9j/'))
await call('/jb/cover/'+id+'/invalid','GET',undefined,null,400)
const tracks='/jb/playlist/'+id
await call(tracks+'/Secret','GET',undefined,null,400)
assert.equal((await get(tracks+'/Jazz?page=1')).items[0].name,'Green')
assert.deepEqual((await get('/jb/queue/'+id)).queue.map(t=>t.id),['Green','Blue','Blue'])
const buy=(song,page,expected=200)=>call('/jb/invoice/'+id+'/'+song,'POST',{page,playlist_id:'Jazz',sats:1},null,expected)
await buy('Green',0,400)
console.log('Verified owner, authorization replay, token rotation, filters, pagination and queue order')
const original=Boolean(process.env.PYTHON_SOURCE)
let legacy
if(original){
 const user=await http('/api/v1/auth')
 legacy=await http('/jukebox/api/v1/jukebox','POST',{user:user.id,title:params.title,price:42,wallet,sp_user:'unit',sp_secret:'test',sp_access_token:'test',sp_refresh_token:'test',sp_device:'Studio-Studio',sp_playlists:'Jazz-Jazz'},null,user.wallets[0].adminkey)
}
const {chromium}=createRequire(core+'/package.json')('playwright')
const browser=await chromium.launch()
try{
 for(const [width,height] of [[1440,960],[390,844]])for(const dark of [false,true])for(const old of original?[true,false]:[false]){
  const context=await browser.newContext({viewport:{width,height},timezoneId:'UTC'})
  await context.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort())
  await context.addCookies([{name:'cookie_access_token',value:owner,url:base},{name:'is_lnbits_user_authorized',value:'true',url:base}])
  const page=await context.newPage()
  const errors=[]
  page.setDefaultTimeout(13000)
  page.on('pageerror',()=>errors.push('page exception'))
  page.on('console',m=>{if(m.type()==='error'||/content security policy/i.test(m.text()))errors.push('console or CSP error')})
  await page.addInitScript(()=>{if(window===window.top&&location.protocol==='http:')localStorage.setItem('lnbits.disclaimerShown','true')})
  const prefix='dist/'+(old?'python':'wasm')+'-'+width+'-'+(dark?'dark':'light')
  const theme='?dark='+dark
  const root=old?'/jukebox':'/ext/songqueue'
  const ui=old?page:page.frameLocator('iframe.wasm-extension-frame')
  await page.goto(base+root+(old?'/':'')+theme)
  await ui.getByText('Studio Jazz',{exact:true}).first().waitFor()
  await ui.locator(dark?'body.body--dark':'body.body--light').waitFor()
  await page.screenshot({path:prefix+'.png'})
  await ui.getByText('Add Spotify Jukebox',{exact:true}).first().click()
  await ui.getByText('Jukebox name',{exact:true}).first().waitFor()
  await page.waitForTimeout(330)
  await page.screenshot({path:prefix+'-add.png'})
  await context.clearCookies()
  await page.goto(base+root+'/'+(old?legacy.id:id)+theme)
  await ui.getByText(/Gold -/).first().waitFor()
  await page.waitForTimeout(220)
  await page.screenshot({path:prefix+'-public.png'})
  await ui.getByText(/Blue -/).first().click()
  await ui.getByText(/Play for/).first().waitFor()
  if(!old){
    await ui.getByText(/Play for/).first().click()
    await ui.locator('canvas').first().waitFor()
    assert.deepEqual(errors,[])
  }
  await context.close()
  console.log('Verified',prefix)
 }
}finally{await browser.close()}
const status=id=>get('/jb/status/'+id)
for(const [song,page,position] of [['Blue',0,1],['Green',1,2],['Gold',1,3]]){
 const order=await buy(song,page)
 assert.equal(order.sats,42)
 assert.equal((await status(order.id)).paid,false)
 await pay(order.invoice)
 await new Promise(resolve=>setTimeout(resolve,700))
 const states=await Promise.all([status(order.id),status(order.id)])
 for(const row of states){
  assert.equal(row.position,position)
  assert.equal(row.stage,position===3?'submitting':'submitted')
 }
 if(position===3){
   const route='/orders/'+order.id+'/confirm'
   await call(route,'POST',{verified_playback:true},visitor,400)
   await call(route,'POST',{verified_playback:true})
   await call(route,'POST',{verified_playback:true},owner,400)
 }
}
assert.equal((await call('/boxes'))[0].profit,126)
console.log('Verified FakeWallet credit, playback, duplicate checks and manual reconciliation')
