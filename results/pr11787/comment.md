<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 152 ms | 152 ms | +3% (+4 ms) (−1% … +28%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 7 ms | 9 ms | +12% (+1 ms) (±0% … +25%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 8 ms | 9 ms | +5% (±0 ms) (−3% … +17%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +3% (+19 ms) (+2% … +4%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−21% … +5%) | 25.7% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−9% … +2%) | 16.2% |
| ✅ | large-scene | Main-thread CPU | +3% (+19 ms) (+2% … +4%) | 5.0% |
| ✅ | large-scene | Server CPU | −1% (±0 ms) (−16% … +5%) | 17.5% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +2% (+12 ms) (+1% … +3%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−8% … +3%) | 14.1% |
| ✅ | select-move-undo | Main-thread CPU | +2% (+23 ms) (+1% … +3%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +2% (+10 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−18% … +7%) | 22.4% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +8%) | 12.6% |
| ✅ | pan-zoom-menu | Main-thread CPU | +2% (+16 ms) (+1% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `bd9594f87ee82e7485da11ae808467379ccab216` at merge base `bd9594f`; PR: `8d8a979822044d46424e306f2d3950813f23f185` at `8d8a979`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
