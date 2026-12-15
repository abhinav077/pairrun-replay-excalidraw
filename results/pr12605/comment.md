<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ❔ | large-scene | FCP | 160 ms | 160 ms | +2% (+3 ms) (−2% … +17%) | Inconclusive |
| ❔ | select-move-undo | FCP | 160 ms | 164 ms | ±0% (±0 ms) (−2% … +28%) | Inconclusive |
| ❔ | select-move-undo | TTFB | 2 ms | 2 ms | +6% (±0 ms) (±0% … +13%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CUmS-mBz.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CUmS-mBz.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CUmS-mBz.js` | Removed request |

📍 **large-scene · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/common/src/constants.ts:580` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/common/src/constants.ts:580` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/common/src/constants.ts:580` *(likely)*

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−8% … +3%) | 27.9% |
| ✅ | large-scene | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −3% (±0 ms) (−16% … +14%) | 28.3% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +2% (±0 ms) (−5% … +13%) | 14.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−2 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−21% … +25%) | 29.3% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −7% (−1 ms) (−15% … +4%) | 14.5% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |

Changed files no flow loaded: `packages/excalidraw/components/Minimap/minimap-controller.chunk.ts`, `packages/excalidraw/components/Minimap/minimap-shared.chunk.ts`, `packages/excalidraw/components/Minimap/minimap-worker.chunk.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b9c960475ee003419a43ee5e4c90dc1763081931` at merge base `b9c9604`; PR: `4c17d3c4271302b984af3dbabe243e603966d743` at `4c17d3c`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
