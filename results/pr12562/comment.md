<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 152 ms | 154 ms | +1% (+1 ms) (−19% … +25%) | Inconclusive |
| ❔ | large-scene | Server CPU | 8 ms | 9 ms | +9% (+1 ms) (−1% … +20%) | Inconclusive |
| ❔ | select-move-undo | TTFB | 2 ms | 2 ms | +6% (±0 ms) (−3% … +13%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−10% … +3%) | 10.8% |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−2 ms) (−10% … +1%) | 16.4% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−11% … +7%) | 17.9% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−21% … +17%) | 26.5% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−8% … +20%) | 21.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −7% (−1 ms) (−19% … +4%) | 26.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9342d8639fef7da4a050b5b9fd998e23c08f2e44` at merge base `9342d86`; PR: `76f8b0592134e54305a7c33b81951287c129c0c3` at `76f8b05`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
