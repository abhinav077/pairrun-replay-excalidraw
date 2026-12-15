<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | pan-zoom-menu | FCP | 184 ms | 182 ms | ±0% (±0 ms) (−3% … +21%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +6% (±0 ms) (−6% … +18%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−3 ms) (−4% … +20%) | 20.7% |
| ✅ | large-scene | TTFB | −6% (±0 ms) (−13% … ±0%) | 19.0% |
| ✅ | large-scene | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +2% (±0 ms) (−7% … +15%) | 23.1% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−10% … +2%) | 13.3% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−8% … +9%) | 11.8% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−12% … +15%) | 26.6% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −1% (±0 ms) (−16% … +9%) | 20.9% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d9ff64573f73f44189f4dd6f8f9bde3edcf93323` at merge base `d9ff645`; PR: `734e154462de6d9326e8a178bc03c9626b003a46` at `734e154`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
