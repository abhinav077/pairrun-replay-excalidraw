<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CJamoOmQ.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CJamoOmQ.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CJamoOmQ.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CJamoOmQ.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CJamoOmQ.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CJamoOmQ.js` | Not compressed |
| ❔ | large-scene | Server CPU | 10 ms | 12 ms | +9% (+1 ms) (−15% … +41%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 11 ms | 12 ms | +12% (+1 ms) (−3% … +53%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-DVBXYQYQ.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-DVBXYQYQ.js` | Removed request |

…and 1 more in the raw results.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−5% … +3%) | 15.5% |
| ✅ | large-scene | TTFB | −5% (±0 ms) (−11% … +2%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −2% (−15 ms) (−3% … ±0%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−23% … +4%) | 23.0% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−11% … +12%) | 18.1% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +13% (+1 ms) (−18% … +54%) | 54.2% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `07c8b7b7429b49d98e7dcbb7b5b30d0391376473` at merge base `07c8b7b`; PR: `2fbbb1199e4212aea8344e351ee27ddaaa5160f5` at `2fbbb11`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
