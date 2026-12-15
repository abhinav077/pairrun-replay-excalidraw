<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ❔ | select-move-undo | TTFB | 2 ms | 2 ms | +4% (±0 ms) (±0% … +10%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-B-BNHlGa.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-B-BNHlGa.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-B-BNHlGa.js` | Removed request |

📍 **large-scene · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/components/App.tsx:330` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/components/App.tsx:330` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/components/App.tsx:330` *(likely)*

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−14% … +6%) | 21.7% |
| ✅ | large-scene | TTFB | +3% (±0 ms) (±0% … +7%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −6% (±0 ms) (−17% … +9%) | 33.1% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−2 ms) (−22% … +1%) | 21.5% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +5% (±0 ms) (−13% … +22%) | 30.4% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−3% … +3%) | 16.3% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−7% … +7%) | 10.8% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −2% (±0 ms) (−15% … +18%) | 37.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5cbba7f56edb171c07908b83616aeea7948e1c5c` at merge base `5cbba7f`; PR: `e36df3e993ebc3b8ef2eaa31636b7e3ddce56a7b` at `e36df3e`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
