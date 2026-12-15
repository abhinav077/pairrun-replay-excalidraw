<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-VRsybfDG.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-VRsybfDG.css` | Not compressed |
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-c_NszRrP.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-c_NszRrP.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-VRsybfDG.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-VRsybfDG.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-c_NszRrP.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-c_NszRrP.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-VRsybfDG.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-VRsybfDG.css` | Not compressed |

…and 8 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-VRsybfDG.css` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-VRsybfDG.css` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-c_NszRrP.js` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-c_NszRrP.js` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-VRsybfDG.css` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-VRsybfDG.css` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-c_NszRrP.js` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-c_NszRrP.js` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-VRsybfDG.css` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-VRsybfDG.css` → `packages/excalidraw/actions/actionCanvas.tsx:155` *(likely)*
…and 2 more causes in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−1 ms) (−3% … +1%) | 12.4% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−7% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | +1% (+12 ms) (±0% … +3%) | 5.0% |
| ✅ | large-scene | Server CPU | +5% (+1 ms) (−18% … +31%) | 51.5% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−3% … +14%) | 16.2% |
| ✅ | select-move-undo | TTFB | −6% (±0 ms) (−11% … ±0%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +5% (±0 ms) (−9% … +33%) | 36.6% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−3% … ±0%) | 10.0% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +6% (+1 ms) (−27% … +31%) | 80.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `452e2807df4ab07e0a9045cb578e71dd663e18df` at merge base `452e280`; PR: `77972432bd9018e7fd923ac9038516e432eaf38f` at `7797243`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
