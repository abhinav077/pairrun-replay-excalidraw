<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | Server CPU | 9 ms | 9 ms | +2% (±0 ms) (−4% … +17%) | Inconclusive |
| ❔ | select-move-undo | FCP | 144 ms | 148 ms | +1% (+2 ms) (−5% … +26%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 9 ms | 8 ms | +6% (+1 ms) (−7% … +22%) | Inconclusive |

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −21% (−31 ms) (−24% … −1%) | 18.2% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +2%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−7% … +4%) | 10.8% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | ±0% (±0 ms) (−9% … +10%) | 17.7% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−21% … +4%) | 24.9% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−8% … +6%) | 14.8% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1415c408b489ee1da377244d9eb39d1043a9b6db` at merge base `1415c40`; PR: `d8c300204cbb06b619c428c1582b4806eaded214` at `d8c3002`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
