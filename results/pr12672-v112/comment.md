<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 188 ms | 184 ms | +1% (+2 ms) (−2% … +28%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +6%) | 20.4% |
| ✅ | large-scene | Main-thread CPU | +1% (+10 ms) (−1% … +3%) | 5.0% |
| ✅ | large-scene | Server CPU | −8% (−1 ms) (−33% … +19%) | 47.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−3% … +5%) | 15.6% |
| ✅ | select-move-undo | TTFB | +8% (±0 ms) (±0% … +20%) | 28.6% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −17% (−2 ms) (−31% … −2%) | 34.6% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (±0% … +6%) | 15.3% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +8% (+1 ms) (−10% … +38%) | 58.1% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a63268c2b8b7953793e93c307c859b275e715e89` at merge base `a63268c`; PR: `16b3ea0509d261d104fbd6a88fbe5b2a16e0959a` at `16b3ea0`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
