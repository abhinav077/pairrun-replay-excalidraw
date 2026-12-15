<!-- pairrun -->
## pairrun · ❔ 4 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 148 ms | 150 ms | +1% (+2 ms) (−3% … +27%) | Inconclusive |
| ❔ | select-move-undo | TTFB | 2 ms | 2 ms | +2% (±0 ms) (−3% … +10%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 9 ms | 9 ms | +6% (+1 ms) (−3% … +20%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 148 ms | 148 ms | +4% (+6 ms) (±0% … +27%) | Inconclusive |

ℹ️ TTFB in "large-scene" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "pan-zoom-menu" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−19% … +4%) | 18.1% |
| ✅ | large-scene | TTFB | +3% (±0 ms) (−4% … +10%) | 11.5% |
| ✅ | large-scene | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | +2% (±0 ms) (−7% … +13%) | 17.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | Main-thread CPU | +1% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | −2% (±0 ms) (−6% … +2%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −1% (±0 ms) (−11% … +7%) | 16.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0262c0e3395f371bb2b58aba75ed98674c31188c` at merge base `0262c0e`; PR: `54e87068e5fdead440b6104109520d9599fc1d39` at `54e8706`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
