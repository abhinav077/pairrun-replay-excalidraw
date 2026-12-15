<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DDZrJsvD.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DDZrJsvD.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DDZrJsvD.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DDZrJsvD.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DDZrJsvD.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DDZrJsvD.js` | Not compressed |
| ❔ | large-scene | FCP | 140 ms | 142 ms | +2% (+2 ms) (−2% … +28%) | Inconclusive |
| ❔ | large-scene | TTFB | 1 ms | 2 ms | +7% (±0 ms) (±0% … +14%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |

…and 1 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-DDZrJsvD.js` → `packages/common/src/keys.ts:40` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-DDZrJsvD.js` → `packages/common/src/keys.ts:40` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-DDZrJsvD.js` → `packages/common/src/keys.ts:40` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-DDZrJsvD.js` → `packages/common/src/keys.ts:40` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-DDZrJsvD.js` → `packages/common/src/keys.ts:40` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-DDZrJsvD.js` → `packages/common/src/keys.ts:40` *(likely)*

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | +2% (±0 ms) (−7% … +14%) | 15.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−6% … +3%) | 18.2% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−9% … ±0%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−12% … +18%) | 26.9% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−14% … +3%) | 16.2% |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−9% … +3%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −3% (±0 ms) (−22% … +13%) | 26.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d039e3174658a31ae745059f6e4c8e72fede1174` at merge base `d039e31`; PR: `03ce5f13422ceff0cf245482738945e768286ad7` at `03ce5f1`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
