<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 140 ms | 144 ms | +1% (+2 ms) (−1% … +28%) | Inconclusive |
| ❔ | select-move-undo | FCP | 142 ms | 140 ms | ±0% (±0 ms) (−21% … +25%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +4%) | 11.1% |
| ✅ | large-scene | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −11% (−1 ms) (−24% … +3%) | 28.5% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | +4% (±0 ms) (−3% … +11%) | 12.3% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +10% (+1 ms) (−1% … +22%) | 25.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −12% (−18 ms) (−23% … ±0%) | 17.3% |
| ✅ | pan-zoom-menu | TTFB | +2% (±0 ms) (−3% … +8%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +3% (±0 ms) (−12% … +18%) | 30.1% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7d56486438ade0124aedf876435b680503cf5178` at merge base `7d56486`; PR: `d3d68c832796517ee8832aa60b3907083efee34e` at `d3d68c8`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
