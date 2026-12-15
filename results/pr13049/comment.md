<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 148 ms | 152 ms | +4% (+6 ms) (−16% … +31%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ TTFB in "select-move-undo" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−3% … +3%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −4% (−6 ms) (−23% … +19%) | 28.6% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+2 ms) (−2% … +3%) | 5.0% |
| ✅ | large-scene | Server CPU | −3% (±0 ms) (−10% … +12%) | 26.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −2% (−10 ms) (−4% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | +3% (±0 ms) (±0% … +9%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−13 ms) (−3% … ±0%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +4% (±0 ms) (−4% … +14%) | 15.2% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−5 ms) (−3% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −3% (−5 ms) (−22% … +4%) | 25.0% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−19% … +8%) | 24.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −8% (−1 ms) (−18% … +4%) | 16.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6f2beafc661ffa22a88780447f15ca04eac1f5e0` at merge base `6f2beaf`; PR: `a009020118bd656aadce61b796e77b382fcb12af` at `a009020`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
