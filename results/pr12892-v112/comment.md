<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 146 ms | 148 ms | +4% (+6 ms) (−1% … +30%) | Inconclusive |
| ❔ | select-move-undo | FCP | 146 ms | 148 ms | +1% (+2 ms) (±0% … +28%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 8 ms | 8 ms | −2% (±0 ms) (−7% … +17%) | Inconclusive |

ℹ️ LCP in "select-move-undo" rose with run order on PR only (τ +0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "pan-zoom-menu" rose with run order on PR only (τ +0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−12% … +4%) | 26.4% |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−6% … +6%) | 11.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−11% … +6%) | 17.8% |
| ✅ | select-move-undo | Main-thread CPU | +2% (+18 ms) (±0% … +3%) | 5.0% |
| ✅ | select-move-undo | Server CPU | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +3% (+4 ms) (±0% … +6%) | 14.7% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +7%) | 14.1% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `91ce54617b11a1b37f4f7ac35ad7c0a94043a308` at merge base `91ce546`; PR: `68e5786446bdfc895eb2b1fe0ab4c630418419c0` at `68e5786`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 31 s · raw samples: `result.json in the pairrun-results artifact`
</details>
