<!-- pairrun -->
## pairrun · ❔ 6 inconclusive · ✅ 16 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 140 ms | 140 ms | +1% (+2 ms) (−3% … +29%) | Inconclusive |
| ❔ | large-scene | TTFB | 1 ms | 1 ms | +8% (±0 ms) (+1% … +12%) | Inconclusive |
| ❔ | large-scene | Server CPU | 7 ms | 7 ms | +13% (+1 ms) (±0% … +31%) | Inconclusive |
| ❔ | select-move-undo | FCP | 140 ms | 140 ms | ±0% (±0 ms) (−5% … +27%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 6 ms | 7 ms | +19% (+1 ms) (+7% … +45%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 7 ms | 7 ms | +3% (±0 ms) (−4% … +13%) | Inconclusive |

<details><summary>16 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | Main-thread CPU | +1% (+5 ms) (−1% … +3%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−7% … +8%) | 14.7% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−23% … +4%) | 27.7% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−4% … +8%) | 12.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7edce43eca060a76f1cc29821d013706fde47687` at merge base `7edce43`; PR: `4a09981884b39c194eb81efd05f04ec6f4e2fae0` at `4a09981`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
