<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 156 ms | 158 ms | +2% (+3 ms) (−2% … +29%) | Inconclusive |
| ❔ | select-move-undo | FCP | 156 ms | 156 ms | +1% (+1 ms) (−3% … +29%) | Inconclusive |

ℹ️ TTFB in "large-scene" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +2%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−9% … +7%) | 12.2% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | −6% (±0 ms) (−15% … +3%) | 16.4% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+13 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−14% … +9%) | 18.3% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−4% … +2%) | 16.7% |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−12% … +6%) | 15.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +4% (±0 ms) (−7% … +11%) | 12.8% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c61f14cafbc273887723b8317f8b67455615c436` at merge base `c61f14c`; PR: `ee443166ac68d7f7c5ff029e44ab68f61a70a331` at `ee44316`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
