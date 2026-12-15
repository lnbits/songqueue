# Migration checks

[Source jukebox](https://github.com/lnbits/jukebox/tree/4c484997257c40e3abdd1ca7964a8662ee5afb5b). Fresh installs only.

* Compare the management table, setup wizard, playlists, queue, public page and disconnected-device state under both themes at 390 and 1440 pixels.
* Verify wallet ownership, owner isolation, callback binding, expiry, replay, secret filtering, refresh and rate limits with a simulated provider.
* Walk playlists and tracks page by page. Offer songs only on selected playlists. Reject unknown tracks and disconnected devices.
* Match invoice hash, source, direction, wallet and millisatoshis. Test concurrent settlement, ordered submissions, repeated events, playback versus queue and a lost playback response.
* Install from a validated ZIP, approve permissions, enable, deactivate and reactivate on clean pinned LNbits.
