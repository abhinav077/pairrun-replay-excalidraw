<!-- pairrun -->
## pairrun · ⚠️ 9 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BTMKGakR.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BTMKGakR.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BTMKGakR.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BTMKGakR.css` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-BTMKGakR.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-BTMKGakR.css` | Not compressed |
| ❔ | pan-zoom-menu | Server CPU | 11 ms | 13 ms | +4% (±0 ms) (−7% … +31%) | Inconclusive |

…and 6 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/index.tsx:119` *(likely)*, seen at line 186
📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-BTMKGakR.css` → `excalidraw-app/data/googleFonts.tsx:17` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-BTMKGakR.css` → `excalidraw-app/data/googleFonts.tsx:17` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/index.tsx:119` *(likely)*, seen at line 186
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-BTMKGakR.css` → `excalidraw-app/data/googleFonts.tsx:17` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-BTMKGakR.css` → `excalidraw-app/data/googleFonts.tsx:17` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/index.tsx:119` *(likely)*, seen at line 186
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-BTMKGakR.css` → `excalidraw-app/data/googleFonts.tsx:17` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-BTMKGakR.css` → `excalidraw-app/data/googleFonts.tsx:17` *(likely)*

ℹ️ FCP in "large-scene" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +2% (+16 ms) (+1% … +3%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +3% (+7 ms) (−1% … +6%) | 14.8% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−3% … +7%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | +1% (+11 ms) (−1% … +3%) | 5.0% |
| ✅ | large-scene | Server CPU | −2% (±0 ms) (−23% … +20%) | 36.8% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +2% (+4 ms) (−12% … +4%) | 14.5% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−8% … +9%) | 14.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | ±0% (±0 ms) (−8% … +21%) | 28.3% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +3% (+6 ms) (+1% … +6%) | 10.4% |
| ✅ | pan-zoom-menu | TTFB | −1% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a5bcfefbf724310b1cb3e49674f309fbe013a306` at merge base `a5bcfef`; PR: `2e6ead044f4b8fdb54b0d8d30c101ea29d359a0a` at `2e6ead0`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
