# Song Queue 0.1.1

Rust WASM migration of [lnbits/jukebox](https://github.com/lnbits/jukebox/tree/4c484997257c40e3abdd1ca7964a8662ee5afb5b). Select tracks from Spotify playlists and queue settled Lightning requests.

This patch raises the minimum LNbits version to **1.8.0-rc1** for transactional queue updates. Tested against core [b8e160f74](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). Install the attached `songqueue-0.1.1.zip` after checking SHA256SUMS. Fresh installs only.

Only simulated Spotify and FakeWallet were tested. Review [Spotify platform restrictions](https://developer.spotify.com/documentation/web-api/reference/add-to-queue) before deployment. This release conveys no streaming or commercial rights.
