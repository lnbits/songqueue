use crate::{model::*, spotify};
use serde_json::json;

fn fixture() -> BoxConfig {
    BoxConfig {
        id: "box".into(),
        wallet: "wallet".into(),
        state: "state".into(),
        issued: 20,
        secret: "never".into(),
        refresh: "old".into(),
        playlists: r#"[{"id":"a","name":"A"}]"#.into(),
        ..Default::default()
    }
}
fn order() -> Order {
    Order {
        id: "o".into(),
        box_id: "box".into(),
        wallet: "wallet".into(),
        stage: "waiting".into(),
        sats: 50,
        hash: "hash".into(),
        ..Default::default()
    }
}
#[test]
fn state_binding() {
    let mut b = fixture();
    assert!(b.consume("other", 21).is_err());
    assert!(b.consume("state", 620).is_err());
    assert!(b.consume("state", 19).is_err());
    b.consume("state", 619).unwrap();
    assert!(b.consume("state", 619).is_err());
    assert!(b.consume("", 619).is_err());
}
#[test]
fn private_fields() {
    let b = fixture();
    for v in [b.public(), b.owner()] {
        for k in ["secret", "state", "refresh", "access", "client"] {
            assert!(v.get(k).is_none());
        }
    }
    assert!(b.public().get("wallet").is_none());
    assert!(order().view().get("hash").is_none());
}
#[test]
fn rotate_tokens() {
    let mut b = fixture();
    let a = json!({"access_token":"new"});
    assert!(b.tokens(&a, true).is_err());
    b.tokens(&a, false).unwrap();
    assert_eq!(b.refresh, "old");
    b.tokens(
        &json!({"access_token":"fresh","refresh_token":"rotated"}),
        false,
    )
    .unwrap();
    assert_eq!(b.refresh, "rotated");
    assert!(
        b.tokens(&json!({"access_token":"bad\nheader"}), false)
            .is_err()
    );
}
#[test]
fn price_bounds() {
    for x in [
        json!(-1),
        json!(0),
        json!(1.5),
        json!("4"),
        json!(100000001),
    ] {
        assert!(price(&x).is_err())
    }
    assert_eq!(price(&json!(100000000)), Ok(100000000));
}
#[test]
fn order_credit() {
    let mut b = fixture();
    let mut a = order();
    let mut c = order();
    c.id = "other".into();
    a.credit(&mut b).unwrap();
    assert!(a.credit(&mut b).is_err());
    c.credit(&mut b).unwrap();
    assert_eq!((a.position, c.position, b.profit), (1, 2, 100));
    b.wallet = "different".into();
    assert!(order().credit(&mut b).is_err());
}
#[test]
fn settlement() {
    let paid = json!({"extension":"songqueue","walletId":"wallet","extra":{"source_id":"o"},"status":"success","paymentHash":"hash","pending":false,"amount":50000});
    order().event(&paid).unwrap();
    for k in [
        "walletId",
        "paymentHash",
        "status",
        "extension",
        "pending",
        "extra",
        "amount",
    ] {
        let mut bad = paid.clone();
        bad[k] = json!(-50000);
        assert!(order().event(&bad).is_err())
    }
}
#[test]
fn ids_and_urls() {
    for s in ["a/b", "a?", "x#", "../a", "", "a&token", "a%2fb"] {
        assert!(!valid_id(s))
    }
    assert!(fixture().allow("a").is_ok());
    assert!(fixture().allow("unknown").is_err());
    assert_eq!(spotify::encode("a/b&= +"), "a%2Fb%26%3D%20%2B");
    for s in [
        "http://localhost",
        "https://bad@other",
        "https://ok/bad",
        "http://127.0.0.1:99.attack",
    ] {
        assert!(callback(s, "id").is_err())
    }
    assert_eq!(
        callback("https://example.org", "id").unwrap(),
        "https://example.org/api/v1/ext/songqueue/spotify/cb/id"
    );
}
#[test]
fn ordered_duplicates() {
    let a = json!({"id":"a","name":"One"});
    let b = json!({"id":"b","name":"Two"});
    let page=spotify::tracks(&json!({"items":[{"track":a},{"item":b},{"item":null}],"next":"https://untrusted.invalid/"}),0).unwrap();
    assert_eq!(page["items"].as_array().unwrap().len(), 2);
    assert_eq!(page["more"], true);
    assert!(page.get("next").is_none());
    let queue = spotify::queue_view(&json!({"currently_playing":a,"queue":[b,a,b]})).unwrap();
    assert_eq!(queue["queue"][0], queue["queue"][2]);
    assert_eq!(queue["queue"][1]["id"], "a");
}
