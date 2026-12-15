use crate::{Result, host, lnbits::extension::host as wit, model::*};
use base64::{Engine, engine::general_purpose::STANDARD};
use serde_json::{Value, json};

pub fn consent(b: &BoxConfig) -> String {
    format!(
        "https://accounts.spotify.com/authorize?client_id={}&response_type=code&redirect_uri={}&state={}&show_dialog=true&scope=user-read-playback-state%20user-modify-playback-state%20user-read-currently-playing%20playlist-read-private%20playlist-read-collaborative",
        encode(&b.client),
        encode(&b.redirect),
        encode(&b.state)
    )
}
pub fn exchange(b: &mut BoxConfig, code: Option<&str>) -> Result<()> {
    let body = match code {
        Some(c) => format!(
            "grant_type=authorization_code&code={}&redirect_uri={}",
            encode(c),
            encode(&b.redirect)
        ),
        None => format!(
            "grant_type=refresh_token&refresh_token={}",
            encode(&b.refresh)
        ),
    };
    let auth = STANDARD.encode(format!("{}:{}", b.client, b.secret));
    let r = wit::http_request(&wit::HttpRequestOptions {
        response_encoding: None,
        method: "POST".into(),
        url: "https://accounts.spotify.com/api/token".into(),
        headers: vec![
            (
                "Content-Type".into(),
                "application/x-www-form-urlencoded".into(),
            ),
            ("Authorization".into(), format!("Basic {auth}")),
        ],
        body: Some(body),
    });
    if r.status_code != 200 {
        return Err("Spotify authorization failed.");
    }
    b.tokens(&json_body(&r.body)?, code.is_some())?;
    host::set("boxes", b)
}
pub fn options(b: &mut BoxConfig) -> Result {
    let devices = devices(b)?;
    let mut lists = vec![];
    for i in 0..50 {
        let page = read(b, &format!("me/playlists?limit=20&offset={}", 20 * i))?;
        let items = page["items"].as_array().ok_or("Missing playlists.")?;
        lists.extend(items.iter().filter_map(named));
        if page["next"].is_null() {
            return Ok(json!({"devices":devices,"playlists":lists}));
        }
    }
    Err("Too many playlists to display.")
}
pub fn connected(b: &mut BoxConfig) -> Result<bool> {
    Ok(devices(b)?.iter().any(|d| d["id"] == b.device))
}
pub fn page(b: &mut BoxConfig, playlist: &str, index: u64) -> Result {
    b.allow(playlist)?;
    if index >= 500 {
        return Err("Invalid track page.");
    }
    let raw = read(
        b,
        &format!("playlists/{playlist}/items?limit=20&offset={}", 20 * index),
    )?;
    tracks(&raw, index)
}
pub fn tracks(raw: &Value, index: u64) -> Result {
    let items = raw["items"]
        .as_array()
        .ok_or("Missing tracks.")?
        .iter()
        .filter_map(|row| {
            track(if row["item"].is_object() {
                &row["item"]
            } else {
                &row["track"]
            })
        })
        .collect::<Vec<_>>();
    Ok(json!({"items":items,"page":index,"more":!raw["next"].is_null()}))
}
pub fn queue(b: &mut BoxConfig) -> Result {
    let raw = read(b, "me/player/queue")?;
    queue_view(&raw)
}
pub fn queue_view(raw: &Value) -> Result {
    let queue: Vec<_> = raw["queue"]
        .as_array()
        .ok_or("Missing queue.")?
        .iter()
        .filter_map(track)
        .collect();
    Ok(json!({"playing":track(&raw["currently_playing"]),"queue":queue}))
}
pub fn is_playing(b: &mut BoxConfig) -> Result<bool> {
    let player = read(b, "me/player")?;
    if player.is_null() {
        return Ok(false);
    }
    if player["device"]["id"] != b.device && player["is_playing"] == true {
        return Err("Activate the selected device.");
    }
    player["is_playing"]
        .as_bool()
        .ok_or("Unknown playback state.")
}
pub fn submit(b: &mut BoxConfig, song: &str, playing: bool) -> Result<()> {
    if !valid_id(song) || !valid_id(&b.device) {
        return Err("Invalid track or device.");
    }
    let path = if playing {
        format!(
            "me/player/queue?uri=spotify%3Atrack%3A{song}&device_id={}",
            b.device
        )
    } else {
        format!("me/player/play?device_id={}", b.device)
    };
    let body = (!playing).then(|| json!({"uris":[format!("spotify:track:{song}")]}).to_string());
    request(b, if playing { "POST" } else { "PUT" }, &path, body)?;
    Ok(())
}
pub fn encode(s: &str) -> String {
    let mut out = String::new();
    for c in s.bytes() {
        if c.is_ascii_alphanumeric() || b"-._~".contains(&c) {
            out.push(c as char)
        } else {
            out.push_str(&format!("%{c:02X}"))
        }
    }
    out
}
fn named(row: &Value) -> Option<Value> {
    let id = text(row, "id", 128).ok()?;
    valid_id(id).then(|| json!({"id":id,"name":row["name"].as_str().unwrap_or_default()}))
}
fn track(row: &Value) -> Option<Value> {
    if row["type"].as_str().is_some_and(|s| s != "track")
        || row["is_local"] == true
        || row["is_playable"] == false
    {
        return None;
    }
    let mut v = named(row)?;
    v["album"] = row["album"]["name"].clone();
    v["artist"] = row["artists"][0]["name"].clone();
    v["image"] = row["album"]["images"]
        .as_array()
        .and_then(|a| a.last())
        .and_then(|img| img["url"].as_str())
        .filter(|url| url.starts_with("https://i.scdn.co/image/"))
        .map_or(Value::Null, |url| json!(url));
    Some(v)
}
fn devices(b: &mut BoxConfig) -> Result<Vec<Value>> {
    Ok(read(b, "me/player/devices")?["devices"]
        .as_array()
        .ok_or("Missing devices.")?
        .iter()
        .filter(|v| v["is_restricted"] != true)
        .filter_map(named)
        .collect())
}
fn read(b: &mut BoxConfig, path: &str) -> Result {
    request(b, "GET", path, None)
}
fn request(b: &mut BoxConfig, method: &str, path: &str, body: Option<String>) -> Result {
    if b.refresh.is_empty() {
        return Err("Connect Spotify first.");
    }
    for attempt in 0..2 {
        let r = wit::http_request(&wit::HttpRequestOptions {
            response_encoding: None,
            method: method.into(),
            url: format!("https://api.spotify.com/v1/{path}"),
            headers: vec![
                ("Authorization".into(), format!("Bearer {}", b.access)),
                ("Content-Type".into(), "application/json".into()),
            ],
            body: body.clone(),
        });
        match r.status_code {
            401 if attempt == 0 => exchange(b, None)?,
            204 => return Ok(Value::Null),
            200..=299 if method != "GET" => return Ok(Value::Null),
            200 => return json_body(&r.body),
            429 => return Err("Spotify rate limit reached. Try later."),
            _ => return Err("Spotify request failed."),
        }
    }
    Err("Reauthorize Spotify.")
}
fn json_body(body: &str) -> Result {
    serde_json::from_str(body).map_err(|_| "Unexpected Spotify response.")
}
