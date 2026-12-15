<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DpVuDPen.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DpVuDPen.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DpVuDPen.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DpVuDPen.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DpVuDPen.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DpVuDPen.js` | Not compressed |
| ❔ | select-move-undo | Server CPU | 7 ms | 9 ms | +9% (+1 ms) (−1% … +19%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 138 ms | 140 ms | +4% (+5 ms) (−1% … +30%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 1 ms | 1 ms | +5% (±0 ms) (±0% … +12%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CtCkgoLJ.js` | Removed request |

…and 2 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-DpVuDPen.js` → `packages/excalidraw/components/TTDDialog/utils/mermaidAutoFix.ts:105` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-DpVuDPen.js` → `packages/excalidraw/components/TTDDialog/utils/mermaidAutoFix.ts:105` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-DpVuDPen.js` → `packages/excalidraw/components/TTDDialog/utils/mermaidAutoFix.ts:105` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-DpVuDPen.js` → `packages/excalidraw/components/TTDDialog/utils/mermaidAutoFix.ts:105` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-DpVuDPen.js` → `packages/excalidraw/components/TTDDialog/utils/mermaidAutoFix.ts:105` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-DpVuDPen.js` → `packages/excalidraw/components/TTDDialog/utils/mermaidAutoFix.ts:105` *(likely)*

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−5% … ±0%) | 11.2% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−7% … +10%) | 13.5% |
| ✅ | large-scene | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −1% (±0 ms) (−8% … +18%) | 22.9% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−21% … +21%) | 28.3% |
| ✅ | select-move-undo | TTFB | +4% (±0 ms) (−4% … +8%) | 13.1% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −5% (±0 ms) (−14% … +5%) | 16.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b7d67f16c49adba264e6eadbbec35551f4ffc57b` at merge base `b7d67f1`; PR: `1a71236e6194950774e9d106e44122d6d32cab6d` at `1a71236`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
