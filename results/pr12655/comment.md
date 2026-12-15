<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/bundler-helpers-CEDABylm.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/bundler-helpers-CEDABylm.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/bundler-helpers-CEDABylm.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/bundler-helpers-CEDABylm.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |

…and 10 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `packages/excalidraw/package.json:77` *(in your diff)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `packages/excalidraw/package.json:77` *(in your diff)*
📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/bundler-helpers-CEDABylm.js` → `excalidraw-app/data/syncable.ts:13` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/bundler-helpers-CEDABylm.js` → `excalidraw-app/data/syncable.ts:13` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `packages/excalidraw/package.json:77` *(in your diff)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `packages/excalidraw/package.json:77` *(in your diff)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/bundler-helpers-CEDABylm.js` → `excalidraw-app/data/syncable.ts:13` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/bundler-helpers-CEDABylm.js` → `excalidraw-app/data/syncable.ts:13` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `packages/excalidraw/package.json:77` *(in your diff)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `packages/excalidraw/package.json:77` *(in your diff)*
…and 2 more causes in the raw results.

ℹ️ LCP in "pan-zoom-menu" rose with run order on base only (τ +0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "pan-zoom-menu" rose with run order on base only (τ +0.59), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−12% … +3%) | 11.7% |
| ✅ | large-scene | Main-thread CPU | −1% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −1% (±0 ms) (−15% … +7%) | 22.4% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−5% … +4%) | 15.9% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +4% (±0 ms) (−7% … +18%) | 22.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−3% … +3%) | 18.0% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−4% … +7%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −8% (−1 ms) (−15% … +1%) | 16.6% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a7d07429540eb10bde81ba6fdede83060373bacd` at merge base `a7d0742`; PR: `5ef5a9e21c6ad5182a4890dac063465e49a682aa` at `5ef5a9e`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 53 s · raw samples: `result.json in the pairrun-results artifact`
</details>
