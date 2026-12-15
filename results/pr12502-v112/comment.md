<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | Server CPU | 10 ms | 11 ms | +10% (+1 ms) (+2% … +24%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 160 ms | 160 ms | ±0% (±0 ms) (−5% … +26%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−22% … +4%) | 25.4% |
| ✅ | large-scene | TTFB | −1% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −3% (−4 ms) (−21% … +1%) | 18.1% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−3% … +9%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +2% (±0 ms) (−8% … +14%) | 16.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +6%) | 20.3% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −8% (−1 ms) (−25% … +3%) | 21.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `06d65f5d17620bdd29ffd5adeff6b90d31ab10b4` at merge base `06d65f5`; PR: `f3e9a112cbd9533aa8f9ad3a62709e16acf9d406` at `f3e9a11`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
