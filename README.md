# Song Queue

A Rust WASM migration of [LNbits Jukebox](https://github.com/lnbits/jukebox/tree/4c484997257c40e3abdd1ca7964a8662ee5afb5b). The owner selects a playback device, playlists and a price in satoshis. A guest searches for a track and pays its invoice. Song Queue checks settlement and requests playback, keeping the provider's queue order and duplicate selections.

**Requires LNbits 1.8.0-rc1 or later.** Verified against [LNbits core b8e160f74de0118bc2e0e25f7b905000c059d0a8](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). This extension uses core support for transactional queue updates. Start with a fresh installation. Existing Python records stay in Jukebox.

**Testing uses a simulated Spotify provider and isolated FakeWallet.** Check [Spotify's playback restrictions](https://developer.spotify.com/documentation/web-api/reference/add-to-queue), including restrictions on commercial streaming, and obtain any required rights before deployment. The test suite needs no provider account. Live provider approval, credentials and actual devices were outside the verification scope.

![Owner table](docs/jukebox.png)
<img src="docs/playlists.png" width="300" alt="Playlist search and upcoming songs">

## Installation and access

Check the attached `songqueue-0.1.1.zip` against `SHA256SUMS`. Use a development manifest pointing to that ZIP, approve the permissions below in the extension manager, activate and enable Song Queue. The integration suite performs these steps with a disposable manifest.

* Extension storage read, write and transactions keep the owner's settings, OAuth state and orders together. Protect database backups as secrets.
* Wallet listing selects an owned receiving wallet. Public invoice creation is restricted to the saved order wallet. Invoice status and Lightning utilities verify the source, payment hash and amount. No spending grant is used.
* HTTPS access is limited to accounts.spotify.com for token exchange, api.spotify.com for device, track and playback requests and i.scdn.co for covers. Covers use validated image identifiers and never receive bearer credentials.
* The per-user schedule checks unsettled orders and resumes queued work every minute. The invoice-paid event and public receipt checks use the same settlement logic.

## Setup and recovery

1. Open Song Queue, choose **Add Spotify Jukebox**, select the wallet, and enter the name and price. Use an authorized Spotify app and a compatible Premium account.
2. Enter the client ID and secret over HTTPS. Copy the exact callback shown by the wizard into the app's registered [redirect URIs](https://developer.spotify.com/documentation/web-api/concepts/redirect_uri). Confirm the Spotify authorization link. Return to the wizard after completing consent. An interrupted setup can be reopened from the table.
3. Choose an active device and the playlists guests can use. Open the share dialog for the public link or QR. The operator controls which playlists are accessible. The service rechecks membership before invoicing.
4. Keep query strings out of proxy logs. The state expires after ten minutes and is consumed before [server-side code exchange](https://developer.spotify.com/documentation/web-api/tutorials/code-flow). Bearer and refresh tokens stay on the server. An expired token triggers one refresh attempt after an explicit 401.
5. The queue position is assigned when a verified payment is credited. A lost provider response leaves the entry reserved. Check the actual device history before confirming observed playback in the owner panel. Later songs wait for that confirmation. Unknown submissions are never blindly repeated.

The API base is `/api/v1/ext/songqueue`. Management uses authenticated `/boxes` routes. Guests browse `/jb/{box_id}`, select a song with `POST /jb/invoice/{box_id}/{song_id}` and check `/jb/status/{order_id}`. Receipts use a random order identifier. The Python endpoints that accepted user-supplied tokens or a different song for an already-paid invoice have been removed. New integrations must use these routes.

## Build and verification

Use Rust 1.96.1, Node 24, Python 3.12 and uv. Export absolute paths for an isolated checkout of the tested dev SHA as `LNBITS_CORE_PATH`, lnbits/lnbits-extensions-wasm at `f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687` as `LNBITS_REGISTRY_PATH`, and the linked Jukebox revision as `PYTHON_SOURCE` for the optional visual comparison.

```sh
rustup target add wasm32-wasip2
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
npm ci --ignore-scripts
make check
make package PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
make test-integration PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
```

See the [checklist](CHECKLIST.md). The last command builds and tests the actual ZIP, cycles activation on a clean server and tests competing users, OAuth replay, refresh, reordering, invoice polling, paid-event replay, jobs and response loss. Playwright captures the table, wizard and public page at 1440 and 390 pixels in light and dark modes. The parent frame limits dialog bounds. The migration displays the selected playlist and preserves repeated songs that the Python UI filtered out. Setup uses text instructions in place of dashboard recordings. Guest invoice updates use polling, so closing the page does not control fulfillment. The runtime has no Python or external script dependencies.

For a release, update version metadata and lockfiles, run the checks above, verify main CI, then tag that exact commit with the corresponding v-prefixed version. Actions tests the ZIP once and forwards it with its checksum and notes to the release job. Verify anonymous asset downloads against the tested artifact.

The templates and icon derive from the original MIT extension. Author credits are preserved in the manifest and interface.

See [third-party notices](THIRD_PARTY_LICENSE) for the LNbits bridge and WIT adaptations.
