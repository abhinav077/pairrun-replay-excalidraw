<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CdIE_BQI.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CdIE_BQI.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CdIE_BQI.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CdIE_BQI.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CdIE_BQI.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CdIE_BQI.js` | Not compressed |
| ❔ | select-move-undo | FCP | 144 ms | 148 ms | +3% (+4 ms) (±0% … +32%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 8 ms | 9 ms | +10% (+1 ms) (+1% … +21%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 148 ms | 148 ms | ±0% (±0 ms) (−1% … +24%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |

…and 2 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-CdIE_BQI.js` → `packages/excalidraw/components/TTDDialog/TTDDialog.tsx:52` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-CdIE_BQI.js` → `packages/excalidraw/components/TTDDialog/TTDDialog.tsx:52` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-CdIE_BQI.js` → `packages/excalidraw/components/TTDDialog/TTDDialog.tsx:52` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-CdIE_BQI.js` → `packages/excalidraw/components/TTDDialog/TTDDialog.tsx:52` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-CdIE_BQI.js` → `packages/excalidraw/components/TTDDialog/TTDDialog.tsx:52` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-CdIE_BQI.js` → `packages/excalidraw/components/TTDDialog/TTDDialog.tsx:52` *(likely)*

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (−1 ms) (−6% … +24%) | 25.2% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +7%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +5% (±0 ms) (−7% … +16%) | 17.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−8% … +7%) | 16.3% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−8% … +7%) | 11.7% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −8% (−1 ms) (−16% … +1%) | 15.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8210c9bbcc103beebc8375963c688e1531dee55d` at merge base `8210c9b`; PR: `9f4c211f3f4be328e323a09028947b053dcd10a8` at `9f4c211`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
