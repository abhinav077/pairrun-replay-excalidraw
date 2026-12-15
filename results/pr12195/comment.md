<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | Server CPU | 11 ms | 16 ms | +15% (+2 ms) (±0% … +41%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +7% (±0 ms) (−2% … +15%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 11 ms | 16 ms | +16% (+2 ms) (±0% … +48%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−16% … +1%) | 11.8% |
| ✅ | large-scene | TTFB | +2% (±0 ms) (±0% … +6%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−1% … +3%) | 12.3% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −14% (−2 ms) (−37% … +6%) | 50.8% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cbac701f59cc03a4a4076e186126abb267bc4503` at merge base `cbac701`; PR: `b118a4d452a68ee3aa752aa2b4e17f2026908f9f` at `b118a4d`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
