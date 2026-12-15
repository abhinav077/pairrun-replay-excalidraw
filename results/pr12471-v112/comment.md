<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | Server CPU | 8 ms | 9 ms | +9% (+1 ms) (−2% … +33%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 148 ms | 148 ms | ±0% (±0 ms) (−3% … +29%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−3% … +13%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−21% … +21%) | 23.7% |
| ✅ | large-scene | TTFB | +3% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+1 ms) (−4% … +5%) | 18.5% |
| ✅ | select-move-undo | TTFB | −5% (±0 ms) (−12% … +2%) | 14.1% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−9% … +8%) | 14.6% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −4% (±0 ms) (−25% … +7%) | 25.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `680160320044370d7f73dbefc66d1496cc410643` at merge base `6801603`; PR: `83d2871bd0f0c146f35945746d455001a60dab73` at `83d2871`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
