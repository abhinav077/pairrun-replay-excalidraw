<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BseoPuVT.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BseoPuVT.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BseoPuVT.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BseoPuVT.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BseoPuVT.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BseoPuVT.js` | Not compressed |
| ❔ | large-scene | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−2% … +11%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 13 ms | 13 ms | +11% (+1 ms) (−8% … +32%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 10 ms | 11 ms | +9% (+1 ms) (−8% … +26%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |

…and 2 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-BseoPuVT.js` → `packages/element/src/embeddable.ts:62` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-BseoPuVT.js` → `packages/element/src/embeddable.ts:62` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-BseoPuVT.js` → `packages/element/src/embeddable.ts:62` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-BseoPuVT.js` → `packages/element/src/embeddable.ts:62` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-BseoPuVT.js` → `packages/element/src/embeddable.ts:62` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-BseoPuVT.js` → `packages/element/src/embeddable.ts:62` *(likely)*

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −2% (−4 ms) (−4% … ±0%) | 10.5% |
| ✅ | large-scene | Main-thread CPU | ±0% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −6% (−1 ms) (−23% … +4%) | 38.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | select-move-undo | TTFB | −6% (±0 ms) (−14% … ±0%) | 23.4% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | pan-zoom-menu | TTFB | +2% (±0 ms) (−5% … +11%) | 14.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `df7947c9bac9744afc588b0f8ba0773774bfb2fc` at merge base `df7947c`; PR: `28246680d2360926d184129a1ac345877a92fda1` at `2824668`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
