<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 2× | 3× | `GET /assets/:hash.js` | More requests |
| ❔ | large-scene | TTFB | 2 ms | 2 ms | +3% (±0 ms) (±0% … +13%) | Inconclusive |
| ❔ | select-move-undo | FCP | 160 ms | 162 ms | +2% (+4 ms) (−2% … +27%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CJamoOmQ.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CJamoOmQ.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-CJamoOmQ.js` | Removed request |

ℹ️ Environment drift: LCP in "select-move-undo" fell with run order on both sides (τ −0.59 base, −0.58 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "pan-zoom-menu" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−20% … +4%) | 22.1% |
| ✅ | large-scene | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +16% (+1 ms) (+1% … +28%) | 32.1% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +2% (±0 ms) (−12% … +19%) | 29.8% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−9% … +5%) | 16.8% |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (−3% … +10%) | 16.8% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −15% (−1 ms) (−32% … +6%) | 45.2% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `680160320044370d7f73dbefc66d1496cc410643` at merge base `6801603`; PR: `83d2871bd0f0c146f35945746d455001a60dab73` at `83d2871`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
