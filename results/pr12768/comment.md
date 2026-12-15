<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DhIPbiiW.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DhIPbiiW.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DhIPbiiW.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DhIPbiiW.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DhIPbiiW.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DhIPbiiW.js` | Not compressed |
| ❔ | large-scene | FCP | 140 ms | 140 ms | +1% (+2 ms) (±0% … +28%) | Inconclusive |
| ❔ | large-scene | Server CPU | 8 ms | 8 ms | +7% (+1 ms) (−4% … +24%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−3% … +10%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-DDZrJsvD.js` | Removed request |

…and 2 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-DhIPbiiW.js` → `packages/element/src/collision.ts:451` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-DhIPbiiW.js` → `packages/element/src/collision.ts:451` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-DhIPbiiW.js` → `packages/element/src/collision.ts:451` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-DhIPbiiW.js` → `packages/element/src/collision.ts:451` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-DhIPbiiW.js` → `packages/element/src/collision.ts:451` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-DhIPbiiW.js` → `packages/element/src/collision.ts:451` *(likely)*

ℹ️ TTFB in "large-scene" fell with run order on base only (τ −0.66), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "pan-zoom-menu" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +3%) | 29.2% |
| ✅ | large-scene | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−1 ms) (−22% … +25%) | 28.8% |
| ✅ | select-move-undo | TTFB | +4% (±0 ms) (−6% … +11%) | 13.7% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−12% … +11%) | 24.1% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−22% … +26%) | 28.9% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−1 ms) (−1% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −7% (−1 ms) (−14% … +4%) | 15.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7513aa74cc591cff5f164712dfea70d9e32423ff` at merge base `7513aa7`; PR: `f0c791eaea4303743c24d269bd699167bc6b626a` at `f0c791e`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 42 s · raw samples: `result.json in the pairrun-results artifact`
</details>
