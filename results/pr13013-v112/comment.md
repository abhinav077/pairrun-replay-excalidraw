<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 146 ms | 148 ms | +3% (+4 ms) (−11% … +28%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 8 ms | 10 ms | +3% (±0 ms) (−3% … +16%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−10% … +4%) | 10.1% |
| ✅ | large-scene | Main-thread CPU | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −8% (−1 ms) (−19% … +7%) | 26.1% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−2% … +4%) | 16.2% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−7% … +7%) | 11.4% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+15 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −3% (±0 ms) (−8% … +6%) | 14.9% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−4% … +3%) | 21.5% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d69bae79ee523da5d5bfe1627ae8ce06272ca9e1` at merge base `d69bae7`; PR: `608723dd322a933533c6bc6fa1d820189e35e65f` at `608723d`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
