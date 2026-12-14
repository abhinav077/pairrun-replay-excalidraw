<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 158 ms | 168 ms | +5% (+7 ms) (−3% … +26%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +11% (±0 ms) (+1% … +38%) | Inconclusive |

ℹ️ TTFB in "large-scene" rose with run order on base only (τ +0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "select-move-undo" rose with run order on PR only (τ +0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−1 ms) (−3% … +3%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −6% (−10 ms) (−23% … −1%) | 20.9% |
| ✅ | large-scene | TTFB | −8% (±0 ms) (−11% … ±0%) | 19.0% |
| ✅ | large-scene | Main-thread CPU | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | large-scene | Server CPU | −7% (−1 ms) (−15% … +5%) | 17.8% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+7 ms) (−1% … +3%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−11% … +15%) | 32.0% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+13 ms) (−1% … +4%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −4% (±0 ms) (−12% … +6%) | 18.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−3% … +4%) | 9.8% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +2% (+4 ms) (−11% … +28%) | 29.5% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−1 ms) (−3% … +3%) | 5.5% |
| ✅ | pan-zoom-menu | Server CPU | +1% (±0 ms) (−7% … +11%) | 15.9% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c61f14cafbc273887723b8317f8b67455615c436` at merge base `c61f14c`; PR: `ee443166ac68d7f7c5ff029e44ab68f61a70a331` at `ee44316`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
