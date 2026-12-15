<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +8% (±0 ms) (+2% … +17%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-DKQcGwvC.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-DKQcGwvC.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-DKQcGwvC.js` | Removed request |

📍 **large-scene · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/components/App.modifiers.ts:12` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/components/App.modifiers.ts:12` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/components/App.modifiers.ts:12` *(likely)*

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +3%) | 10.3% |
| ✅ | large-scene | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +3% (±0 ms) (−15% … +15%) | 21.9% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | select-move-undo | TTFB | −1% (±0 ms) (−11% … +5%) | 24.7% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+15 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +10% (+1 ms) (−5% … +25%) | 30.7% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +3% (±0 ms) (−5% … +13%) | 21.8% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `689c520ed536b4076895201a7fce5b22620da0ea` at merge base `689c520`; PR: `7db1aaf4f827a2115e7583af6c04ec0cec6a5880` at `7db1aaf`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
