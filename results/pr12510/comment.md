<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CZXAAsGD.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CZXAAsGD.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CZXAAsGD.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CZXAAsGD.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CZXAAsGD.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CZXAAsGD.js` | Not compressed |
| ❔ | large-scene | FCP | 144 ms | 142 ms | +3% (+4 ms) (−1% … +28%) | Inconclusive |
| ❔ | large-scene | TTFB | 1 ms | 2 ms | +7% (±0 ms) (+1% … +14%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−3% … +14%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-BiXgfVLr.js` | Removed request |

…and 2 more in the raw results.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −2% (±0 ms) (−12% … +8%) | 20.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−3% … +4%) | 11.1% |
| ✅ | select-move-undo | TTFB | −2% (±0 ms) (−9% … +5%) | 11.4% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−14 ms) (−2% … −1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +2% (+3 ms) (−18% … +30%) | 30.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +2% (±0 ms) (−18% … +16%) | 31.6% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c51edaf2306ee0d39cd9d22f49042ce6d63643ea` at merge base `c51edaf`; PR: `bb3d5bb95b5d96c563ed740fd884916aaa2bfb26` at `bb3d5bb`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
