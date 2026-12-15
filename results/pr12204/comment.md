<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 192 ms | 196 ms | +1% (+2 ms) (−11% … +18%) | Inconclusive |
| ❔ | select-move-undo | TTFB | 2 ms | 2 ms | +6% (±0 ms) (−3% … +19%) | Inconclusive |

ℹ️ FCP in "large-scene" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "pan-zoom-menu" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −2% (−4 ms) (−6% … +1%) | 10.0% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−7% … +7%) | 12.1% |
| ✅ | large-scene | Main-thread CPU | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | Server CPU | −8% (−1 ms) (−18% … ±0%) | 14.3% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | ±0% (±0 ms) (−7% … +14%) | 17.7% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−2% … +3%) | 11.4% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −5% (±0 ms) (−12% … +2%) | 11.1% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ddfd8bd27c9bae4d9f816e80a5cdbb23ad31f693` at merge base `ddfd8bd`; PR: `5090cdd1dab58a26f3e5aa15edde3873cad9120f` at `5090cdd`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
