<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 140 ms | 144 ms | +14% (+19 ms) (±0% … +31%) | Inconclusive |
| ❔ | select-move-undo | FCP | 140 ms | 140 ms | +1% (+2 ms) (−1% … +27%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | −4% (±0 ms) (−9% … ±0%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +1% (±0 ms) (−13% … +10%) | 27.4% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | +4% (±0 ms) (−3% … +10%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−7% … +7%) | 10.8% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−20% … +16%) | 23.5% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +10% (+1 ms) (±0% … +21%) | 26.7% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0cd32e879ec5055c5e148ed009d4956aa5106b44` at merge base `0cd32e8`; PR: `50755837fb152a5e55bcedc72edaa3b13be0bcdb` at `5075583`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
