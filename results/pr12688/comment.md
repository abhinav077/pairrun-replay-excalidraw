<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CnIgzxDY.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CnIgzxDY.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CnIgzxDY.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CnIgzxDY.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CnIgzxDY.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CnIgzxDY.js` | Not compressed |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-CnIgzxDY.js` → `packages/excalidraw/components/App.text.ts:121` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-CnIgzxDY.js` → `packages/excalidraw/components/App.text.ts:121` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-CnIgzxDY.js` → `packages/excalidraw/components/App.text.ts:121` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-CnIgzxDY.js` → `packages/excalidraw/components/App.text.ts:121` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-CnIgzxDY.js` → `packages/excalidraw/components/App.text.ts:121` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-CnIgzxDY.js` → `packages/excalidraw/components/App.text.ts:121` *(likely)*

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−2% … +3%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −4% (−9 ms) (−21% … +3%) | 23.7% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +6%) | 30.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−8% … +8%) | 16.9% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−1 ms) (−17% … +24%) | 25.8% |
| ✅ | select-move-undo | TTFB | +3% (±0 ms) (−3% … +8%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −2% (±0 ms) (−13% … +9%) | 17.3% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −3% (−5 ms) (−21% … +3%) | 22.8% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +3% (±0 ms) (−8% … +15%) | 17.1% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7c5efe88579886c0e98ed6c72f8f3ea1777c82c7` at merge base `7c5efe8`; PR: `a6626b8c71c088d6a3e7b7ab32490aa2cd80dfcc` at `a6626b8`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
