<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-MDbXMZli.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-MDbXMZli.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-MDbXMZli.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-MDbXMZli.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |

…and 8 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-MDbXMZli.js` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-MDbXMZli.js` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-MDbXMZli.js` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-MDbXMZli.js` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:15` *(likely)*
…and 2 more causes in the raw results.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +1% (+2 ms) (−4% … +11%) | 17.9% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +5%) | 17.2% |
| ✅ | large-scene | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−32% … +11%) | 40.4% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−3% … +2%) | 14.4% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−12% … +21%) | 33.1% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−12% … +4%) | 16.1% |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +2% (±0 ms) (−15% … +27%) | 52.1% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f56d05bb8f58336083b442e4803014cc0e90d6c3` at merge base `f56d05b`; PR: `3fc0956aa997b3713179a5d1bc95186702697e4e` at `3fc0956`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
