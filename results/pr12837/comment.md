<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ❔ | large-scene | FCP | 148 ms | 148 ms | +1% (+2 ms) (−3% … +27%) | Inconclusive |
| ❔ | select-move-undo | FCP | 152 ms | 148 ms | ±0% (±0 ms) (−4% … +26%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 148 ms | 150 ms | +3% (+4 ms) (−2% … +29%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CdIE_BQI.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CdIE_BQI.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CdIE_BQI.js` | Removed request |

📍 **large-scene · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/actions/actionAddToLibrary.ts:13` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/actions/actionAddToLibrary.ts:13` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/actions/actionAddToLibrary.ts:13` *(likely)*

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −6% (±0 ms) (−19% … +3%) | 25.9% |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −4% (±0 ms) (−14% … +9%) | 17.2% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−10% … +6%) | 12.8% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−7% … +9%) | 13.7% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | +9% (±0 ms) (±0% … +19%) | 22.5% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +1% (±0 ms) (−6% … +11%) | 20.9% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7f58bb4f714317aa2af57c24981af88f7be78917` at merge base `7f58bb4`; PR: `1c665034ca9b5d977a224db5b64ec2106cbc2ccc` at `1c66503`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
