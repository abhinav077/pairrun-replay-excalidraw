<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BQWgcZxU.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BQWgcZxU.js` | Not compressed |
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BUj_Vlhd.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BUj_Vlhd.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BQWgcZxU.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BQWgcZxU.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BUj_Vlhd.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BUj_Vlhd.css` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BQWgcZxU.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BQWgcZxU.js` | Not compressed |

…and 9 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-BQWgcZxU.js` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-BQWgcZxU.js` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-BUj_Vlhd.css` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-BUj_Vlhd.css` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-BQWgcZxU.js` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-BQWgcZxU.js` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-BUj_Vlhd.css` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-BUj_Vlhd.css` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-BQWgcZxU.js` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-BQWgcZxU.js` → `packages/excalidraw/actions/actionBoundText.tsx:114` *(likely)*
…and 2 more causes in the raw results.

ℹ️ TTFB in "select-move-undo" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −5% (−8 ms) (−23% … +1%) | 23.5% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−7% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | Server CPU | +2% (±0 ms) (−7% … +13%) | 36.5% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−1 ms) (−5% … +3%) | 19.5% |
| ✅ | select-move-undo | TTFB | +2% (±0 ms) (−5% … +10%) | 11.6% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −4% (±0 ms) (−13% … +6%) | 34.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −5% (−8 ms) (−24% … +5%) | 31.2% |
| ✅ | pan-zoom-menu | TTFB | +1% (±0 ms) (−3% … +9%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7aa1c71576dd74bf885c641f0c952730ac09cf28` at merge base `7aa1c71`; PR: `d882579a00f0dc0e2387df7f777f6ab4538c2550` at `d882579`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 26 s · raw samples: `result.json in the pairrun-results artifact`
</details>
