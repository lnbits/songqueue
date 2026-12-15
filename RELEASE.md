# Song Queue 0.1.0

Rust WASM migration of [lnbits/jukebox](https://github.com/lnbits/jukebox/tree/4c484997257c40e3abdd1ca7964a8662ee5afb5b). Select tracks from Spotify playlists and queue settled Lightning requests.

Requires LNbits dev `e3a66e8035a8708cae1614312dadfe57cd26d21e`. The numbered 1.7.1 release lacks storage transactions. Install the attached `songqueue-0.1.0.zip` after checking SHA256SUMS. Fresh installs only.

Only simulated Spotify and FakeWallet were tested. Review [Spotify platform restrictions](https://developer.spotify.com/documentation/web-api/reference/add-to-queue) before deployment. This release conveys no streaming or commercial rights.
