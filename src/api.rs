use crate::{
    Result,
    host::{self, *},
    model::*,
    spotify,
};
use serde_json::{Value, json};

pub fn list_wallets(_: Value) -> Result {
    Ok(json!(wallets()))
}
pub fn boxes(_: Value) -> Result {
    let rows: Vec<BoxConfig> = page("boxes", json!({}), "title", 100, 0, None)?;
    Ok(json!(rows.iter().map(BoxConfig::owner).collect::<Vec<_>>()))
}
pub fn create_box(v: Value) -> Result {
    let wallet = text(&v, "wallet", 128)?;
    if !wallets().iter().any(|w| w["value"] == wallet) {
        return Err("Choose an owned Lightning wallet.");
    }
    let client = text(&v, "client", 128)?;
    if !valid_id(client) {
        return Err("Invalid application ID.");
    }
    let b = BoxConfig {
        id: id("jukebox"),
        title: text(&v, "title", 120)?.into(),
        wallet: wallet.into(),
        price: price(&v["price"])?,
        client: client.into(),
        secret: text(&v, "secret", 512)?.into(),
        playlists: "[]".into(),
        ..Default::default()
    };
    ensure_job()?;
    set("boxes", &b)?;
    Ok(b.owner())
}
pub fn update_box(v: Value) -> Result {
    let mut b = load(&v)?;
    if !v["title"].is_null() {
        b.title = text(&v, "title", 120)?.into();
    }
    if !v["price"].is_null() {
        b.price = price(&v["price"])?;
    }
    if !v["playlists"].is_null() {
        let selected = v["playlists"]
            .as_array()
            .filter(|a| !a.is_empty() && a.len() <= 50)
            .ok_or("Select 1 to 50 playlists.")?;
        let device = text(&v, "device", 128)?;
        let opts = spotify::options(&mut b)?;
        if !opts["devices"]
            .as_array()
            .is_some_and(|a| a.iter().any(|d| d["id"] == device))
        {
            return Err("Unknown playback device.");
        }
        let mut lists = vec![];
        for item in selected {
            let row = opts["playlists"]
                .as_array()
                .and_then(|a| a.iter().find(|p| p["id"] == *item))
                .ok_or("Unknown playlist.")?;
            if !lists.contains(row) {
                lists.push(row.clone())
            }
        }
        b.device = device.into();
        b.playlists = json!(lists).to_string();
    }
    set("boxes", &b)?;
    Ok(b.owner())
}
pub fn delete_box(v: Value) -> Result {
    let b = load(&v)?;
    transaction(|tx| {
        for stage in ["issuing", "waiting", "ready", "submitting"] {
            if !page::<Order>(
                "orders",
                json!({"box_id":b.id,"stage":stage}),
                "created",
                1,
                0,
                Some(tx),
            )?
            .is_empty()
            {
                return Err("Unresolved requests remain.");
            }
        }
        remove("boxes", &b.id, tx)?;
        Ok(Value::Null)
    })
}
pub fn authorize(v: Value) -> Result {
    let mut b = load(&v)?;
    b.redirect = crate::model::callback(text(&v, "origin", 256)?, &b.id)?;
    b.state = format!("{}{}", id("csrf"), id("one"));
    b.issued = now();
    set("boxes", &b)?;
    Ok(json!({"url":spotify::consent(&b),"callback":b.redirect}))
}
pub fn callback(v: Value) -> Result {
    let mut b = transaction(|tx| {
        let mut b: BoxConfig = get_in("boxes", key(&v, "box_id")?, Some(tx))?;
        b.consume(text(&v, "state", 256)?, now())?;
        set_in("boxes", &b, Some(tx))?;
        Ok(b)
    })?;
    spotify::exchange(&mut b, Some(text(&v, "code", 4096)?))?;
    Ok(json!({"message":"Connected. Return to Song Queue."}))
}
pub fn options(v: Value) -> Result {
    spotify::options(&mut load(&v)?)
}
pub fn orders(v: Value) -> Result {
    let rows: Vec<Order> = page(
        "orders",
        json!({"box_id":load(&v)?.id,"stage":"submitting"}),
        "created",
        100,
        0,
        None,
    )?;
    Ok(json!(rows.iter().map(Order::view).collect::<Vec<_>>()))
}
pub fn display(v: Value) -> Result {
    let mut b = load(&v)?;
    let mut view = b.public();
    view["connected"] = json!(!b.device.is_empty() && spotify::connected(&mut b)?);
    Ok(view)
}
pub fn tracks(v: Value) -> Result {
    spotify::page(&mut load(&v)?, key(&v, "playlist_id")?, index(&v)?)
}
pub fn queue(v: Value) -> Result {
    spotify::queue(&mut load(&v)?)
}
pub fn buy(v: Value) -> Result {
    let mut b = load(&v)?;
    let song = key(&v, "song_id")?;
    let tracks = spotify::page(&mut b, key(&v, "playlist_id")?, index(&v)?)?;
    if !tracks["items"]
        .as_array()
        .is_some_and(|a| a.iter().any(|t| t["id"] == song))
    {
        return Err("Track unavailable.");
    }
    if !spotify::connected(&mut b)? {
        return Err("No device connected.");
    }
    let mut order = Order {
        id: id("request"),
        box_id: b.id,
        wallet: b.wallet,
        sats: b.price,
        song: song.into(),
        stage: "issuing".into(),
        created: now(),
        ..Default::default()
    };
    set("orders", &order)?;
    let (hash, bolt, _) = invoice(&order.id, order.sats, "sat", "Jukebox song request")?;
    order.hash = hash;
    order.stage = "waiting".into();
    set("orders", &order)?;
    Ok(json!({"id":order.id,"invoice":bolt,"sats":order.sats}))
}
pub fn check(v: Value) -> Result {
    let key = key(&v, "order_id")?;
    let row: Order = get("orders", key)?;
    reconcile(&row)?;
    if row.stage == "waiting" || row.stage == "ready" {
        dispatch(&row.box_id)?;
    }
    Ok(get::<Order>("orders", key)?.view())
}
pub fn record_payment(evt: Value) -> Result {
    let order: Order = get("orders", key(&evt["extra"], "source_id")?)?;
    order.event(&evt)?;
    reconcile(&order)?;
    dispatch(&order.box_id)?;
    Ok(json!({"ok":true}))
}
pub fn recover(_: Value) -> Result {
    let mut offset = 0;
    for _ in 0..10 {
        let batch = page::<Order>(
            "orders",
            json!({"stage":"waiting"}),
            "created",
            10,
            offset,
            None,
        )?;
        for order in &batch {
            reconcile(order)?;
        }
        if batch.len() < 10 {
            break;
        }
        offset += 10;
    }
    let mut seen = vec![];
    for row in page::<Order>("orders", json!({"stage":"ready"}), "position", 20, 0, None)? {
        if !seen.contains(&row.box_id) {
            dispatch(&row.box_id)?;
            seen.push(row.box_id);
        }
    }
    Ok(json!({"ok":true}))
}
fn reconcile(row: &Order) -> Result<()> {
    if row.stage != "waiting" {
        return Ok(());
    }
    let s = host::status(&row.hash, &row.id);
    if s.pending {
        return Ok(());
    }
    if !s.failed && (!s.paid || s.amount_msat != (row.sats * 1000) as i64) {
        return Err("Unconfirmed invoice.");
    }
    transaction(|tx| {
        let mut order: Order = get_in("orders", &row.id, Some(tx))?;
        if order.stage != "waiting" || order.hash != row.hash {
            return Ok(());
        }
        if s.failed && !s.paid {
            order.stage = "failed".into();
        } else if s.paid && !s.failed {
            let mut b: BoxConfig = get_in("boxes", &row.box_id, Some(tx))?;
            order.credit(&mut b)?;
            set_in("boxes", &b, Some(tx))?;
        } else {
            return Err("Ambiguous invoice.");
        }
        set_in("orders", &order, Some(tx))
    })
}
fn dispatch(box_id: &str) -> Result<()> {
    // A timeout may already have changed playback. Keep later songs queued until reviewed.
    if !page::<Order>(
        "orders",
        json!({"box_id":box_id,"stage":"submitting"}),
        "position",
        1,
        0,
        None,
    )?
    .is_empty()
    {
        return Ok(());
    }
    let Some(mut order) = page::<Order>(
        "orders",
        json!({"box_id":box_id,"stage":"ready"}),
        "position",
        1,
        0,
        None,
    )?
    .pop() else {
        return Ok(());
    };
    let mut b: BoxConfig = get("boxes", box_id)?;
    let playing = spotify::is_playing(&mut b)?;
    transaction(|tx| {
        order = get_in("orders", &order.id, Some(tx))?;
        if order.stage != "ready" {
            return Err("Already submitted.");
        }
        order.stage = "submitting".into();
        set_in("orders", &order, Some(tx))
    })?;
    spotify::submit(&mut b, &order.song, playing)?;
    order.stage = "submitted".into();
    set("orders", &order)
}
fn key<'a>(v: &'a Value, k: &str) -> Result<&'a str> {
    let s = text(v, k, 128)?;
    if valid_id(s) {
        Ok(s)
    } else {
        Err("Invalid identifier.")
    }
}
fn index(v: &Value) -> Result<u64> {
    if v["page"].is_null() {
        return Ok(0);
    }
    v["page"]
        .as_u64()
        .or_else(|| v["page"].as_str()?.parse().ok())
        .ok_or("Invalid page.")
}
fn load(v: &Value) -> Result<BoxConfig> {
    get("boxes", key(v, "box_id")?)
}

pub fn confirm(v: Value) -> Result {
    if v["verified_playback"] != true {
        return Err("Check the Spotify device before confirming.");
    }
    transaction(|tx| {
        let mut order: Order = get_in("orders", key(&v, "order_id")?, Some(tx))?;
        if order.stage != "submitting" || order.position == 0 {
            return Err("No ambiguous request.");
        }
        order.stage = "submitted".into();
        set_in("orders", &order, Some(tx))?;
        Ok(order.view())
    })
}
pub fn cover(v: Value) -> Result {
    use crate::lnbits::extension::host as wit;
    let b = load(&v)?;
    let path = key(&v, "image_id")?;
    if b.device.is_empty() || path.len() != 40 || !path.bytes().all(|c| c.is_ascii_hexdigit()) {
        return Err("Invalid cover.");
    }
    let r = wit::http_request(&wit::HttpRequestOptions {
        method: "GET".into(),
        url: format!("https://i.scdn.co/image/{path}"),
        headers: vec![],
        body: None,
        response_encoding: Some("base64".into()),
    });
    if r.status_code != 200 || !r.body.starts_with("/9j/") {
        return Err("Artwork unavailable.");
    }
    Ok(json!({"src":format!("data:image/jpeg;base64,{}",r.body)}))
}
