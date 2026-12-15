<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | Server CPU | 9 ms | 9 ms | +5% (±0 ms) (−7% … +17%) | Inconclusive |
| ❔ | select-move-undo | FCP | 184 ms | 188 ms | +1% (+2 ms) (−2% … +17%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 184 ms | 192 ms | +7% (+12 ms) (+1% … +24%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +2% (+3 ms) (−4% … +8%) | 16.9% |
| ✅ | large-scene | TTFB | −1% (±0 ms) (−6% … +5%) | 11.5% |
| ✅ | large-scene | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−4% … +7%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −4% (±0 ms) (−16% … +2%) | 14.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (−6% … +12%) | 16.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +1% (±0 ms) (−7% … +16%) | 18.5% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `54adbb413bf781e6b5888a1efaa2ef6cba38944e` at merge base `54adbb4`; PR: `f48f7a568a99fc9c5daebe7ce9fb1a7c58f9bee5` at `f48f7a5`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
