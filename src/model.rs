use crate::Result;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};

#[derive(Serialize, Deserialize, Default, Clone)]
pub struct BoxConfig {
    pub id: String,
    pub title: String,
    pub wallet: String,
    pub price: u64,
    pub profit: u64,
    pub client: String,
    pub secret: String,
    pub state: String,
    pub issued: u64,
    pub redirect: String,
    pub access: String,
    pub refresh: String,
    pub device: String,
    pub playlists: String,
    pub sequence: u64,
}
impl BoxConfig {
    pub fn owner(&self) -> Value {
        json!({"id":self.id,"title":self.title,"wallet":self.wallet,"price":self.price,"profit":self.profit,
   "authorized":!self.refresh.is_empty(),"device":self.device,"playlists":self.selections()})
    }
    pub fn public(&self) -> Value {
        json!({"id":self.id,"title":self.title,"price":self.price,"playlists":self.selections()})
    }
    pub fn selections(&self) -> Vec<Value> {
        serde_json::from_str(&self.playlists).unwrap_or_default()
    }
    pub fn allow(&self, list: &str) -> Result<()> {
        if valid_id(list) && self.selections().iter().any(|v| v["id"] == list) {
            Ok(())
        } else {
            Err("Playlist is unavailable.")
        }
    }
    pub fn consume(&mut self, state: &str, now: u64) -> Result<()> {
        if self.state.is_empty()
            || self.state != state
            || now < self.issued
            || now - self.issued >= 600
        {
            return Err("Expired or invalid authorization.");
        }
        self.state.clear();
        Ok(())
    }
    pub fn tokens(&mut self, v: &Value, first: bool) -> Result<()> {
        let access = text(v, "access_token", 4096)?;
        let refresh = if first || !v["refresh_token"].is_null() {
            text(v, "refresh_token", 4096)?
        } else {
            &self.refresh
        };
        if refresh.is_empty() {
            return Err("Reauthorize Spotify.");
        }
        self.access = access.into();
        self.refresh = refresh.into();
        Ok(())
    }
}
#[derive(Serialize, Deserialize, Default, Clone)]
pub struct Order {
    pub id: String,
    pub box_id: String,
    pub wallet: String,
    pub sats: u64,
    pub song: String,
    pub hash: String,
    pub stage: String,
    pub position: u64,
    pub created: u64,
}
impl Order {
    pub fn event(&self, evt: &Value) -> Result<()> {
        if evt["extension"] != "songqueue"
            || evt["status"] != "success"
            || evt["pending"] != false
            || evt["amount"] != self.sats * 1000
            || evt["walletId"] != self.wallet
            || evt["extra"]["source_id"] != self.id
            || evt["paymentHash"] != self.hash
            || self.hash.is_empty()
        {
            return Err("Unmatched payment.");
        }
        Ok(())
    }
    pub fn credit(&mut self, b: &mut BoxConfig) -> Result<()> {
        if self.box_id != b.id
            || self.wallet != b.wallet
            || self.stage != "waiting"
            || self.hash.is_empty()
        {
            return Err("Invalid order.");
        }
        b.sequence = b.sequence.checked_add(1).ok_or("Queue full.")?;
        b.profit = b.profit.checked_add(self.sats).ok_or("Revenue limit.")?;
        self.position = b.sequence;
        self.stage = "ready".into();
        Ok(())
    }
    pub fn view(&self) -> Value {
        json!({"id":self.id,"song":self.song,"stage":self.stage,"position":self.position,"paid":self.position!=0})
    }
}
pub fn text<'a>(v: &'a Value, k: &str, max: usize) -> Result<&'a str> {
    v[k].as_str()
        .filter(|s| !s.trim().is_empty() && s.len() <= max && !s.chars().any(char::is_control))
        .ok_or("Invalid or missing field.")
}
pub fn valid_id(s: &str) -> bool {
    !s.is_empty()
        && s.len() <= 128
        && s.bytes()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, b'-' | b'_'))
}
pub fn price(v: &Value) -> Result<u64> {
    v.as_u64()
        .filter(|a| (1..=100_000_000).contains(a))
        .ok_or("Invalid satoshi price.")
}
pub fn callback(origin: &str, id: &str) -> Result<String> {
    let authority = origin
        .strip_prefix("https://")
        .or_else(|| {
            origin
                .strip_prefix("http://")
                .filter(|s| s.starts_with("127.0.0.1:"))
        })
        .ok_or("Use an HTTPS origin.")?;
    let (host, port) = authority.split_once(':').unwrap_or((authority, "443"));
    if !valid_id(id)
        || host.is_empty()
        || !host
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || c == b'.' || c == b'-')
        || port.parse::<u16>().unwrap_or_default() == 0
    {
        return Err("Invalid LNbits origin.");
    }
    Ok(format!("{origin}/api/v1/ext/songqueue/spotify/cb/{id}"))
}
