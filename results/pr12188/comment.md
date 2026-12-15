<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-_VvfBPZD.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-_VvfBPZD.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-_VvfBPZD.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-_VvfBPZD.css` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-_VvfBPZD.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-_VvfBPZD.css` | Not compressed |
| ❔ | large-scene | Server CPU | 10 ms | 11 ms | +7% (+1 ms) (−7% … +21%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/:hash.css` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/:hash.css` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/:hash.css` | Removed request |

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-_VvfBPZD.css` → `packages/excalidraw/actions/actionCanvas.tsx:169` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-_VvfBPZD.css` → `packages/excalidraw/actions/actionCanvas.tsx:169` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-_VvfBPZD.css` → `packages/excalidraw/actions/actionCanvas.tsx:169` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-_VvfBPZD.css` → `packages/excalidraw/actions/actionCanvas.tsx:169` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-_VvfBPZD.css` → `packages/excalidraw/actions/actionCanvas.tsx:169` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-_VvfBPZD.css` → `packages/excalidraw/actions/actionCanvas.tsx:169` *(likely)*

ℹ️ TTFB in "select-move-undo" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +1% (+2 ms) (−1% … +5%) | 11.5% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +6%) | 28.4% |
| ✅ | large-scene | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | select-move-undo | TTFB | +3% (±0 ms) (−3% … +8%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−6 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −4% (±0 ms) (−18% … +9%) | 24.4% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −2% (−4 ms) (−10% … +3%) | 14.9% |
| ✅ | pan-zoom-menu | TTFB | +6% (±0 ms) (−3% … +12%) | 18.5% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −6% (−1 ms) (−16% … +8%) | 21.2% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e9eff20829be0c99c0fe7344eb3bdd98850c5830` at merge base `e9eff20`; PR: `d24c496fa284065175a328d11bffedf3c1cc167d` at `d24c496`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
