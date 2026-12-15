<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-ChIR_wHJ.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-ChIR_wHJ.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-ChIR_wHJ.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-ChIR_wHJ.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-ChIR_wHJ.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-ChIR_wHJ.js` | Not compressed |
| ❔ | pan-zoom-menu | FCP | 192 ms | 192 ms | +3% (+5 ms) (−1% … +21%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-ChIR_wHJ.js` → `packages/excalidraw/data/index.ts:131` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-ChIR_wHJ.js` → `packages/excalidraw/data/index.ts:131` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-ChIR_wHJ.js` → `packages/excalidraw/data/index.ts:131` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-ChIR_wHJ.js` → `packages/excalidraw/data/index.ts:131` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-ChIR_wHJ.js` → `packages/excalidraw/data/index.ts:131` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-ChIR_wHJ.js` → `packages/excalidraw/data/index.ts:131` *(likely)*

ℹ️ FCP in "large-scene" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −4% (−8 ms) (−18% … +1%) | 16.1% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−11% … +3%) | 14.8% |
| ✅ | large-scene | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−9% … +12%) | 18.9% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−4 ms) (−14% … +1%) | 11.9% |
| ✅ | select-move-undo | TTFB | +1% (±0 ms) (−6% … +9%) | 20.5% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−10% … +12%) | 22.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | +2% (±0 ms) (−5% … +9%) | 13.4% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −5% (±0 ms) (−17% … +9%) | 20.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7c2c69f0960039051cecc102865c28c76a3cd839` at merge base `7c2c69f`; PR: `7c415aa7d60e438aeaf52b49e355eb1f891c1078` at `7c415aa`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
