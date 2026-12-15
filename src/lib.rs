mod api;
mod host;
mod model;
mod spotify;

use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/songqueue.wit", world: "songqueue", generate_all });
struct Extension;
type Result<T = Value> = std::result::Result<T, &'static str>;

fn run(input: String, f: fn(Value) -> Result, http: bool) -> String {
    let result = serde_json::from_str::<Value>(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f);
    let response = match result {
        Ok(data) if !http => data,
        Ok(body) => json!({"status":200,"body":body,"headers":{"Cache-Control":"no-store"}}),
        Err(error) => json!({"status":400,"body":{"detail":error}}),
    };
    response.to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,api::$name,true) })*
        fn record_payment(input:String)->String{run(input,api::record_payment,false)}
        fn recover(input:String)->String{run(input,api::recover,false)}
    }};
}
routes!(
    list_wallets,
    boxes,
    create_box,
    update_box,
    delete_box,
    authorize,
    options,
    orders,
    callback,
    display,
    tracks,
    cover,
    confirm,
    queue,
    buy,
    check
);
export!(Extension);
#[cfg(test)]
mod tests;
