<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 204 ms | 200 ms | ±0% (±0 ms) (−2% … +21%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−3% … +9%) | 14.5% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −13% (−1 ms) (−24% … −3%) | 23.8% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−6% … +3%) | 14.2% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−10% … +12%) | 18.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −17% (−35 ms) (−20% … ±0%) | 17.7% |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (−3% … +10%) | 11.1% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +1% (±0 ms) (−9% … +13%) | 17.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d43ea82cb3d42438a98abf4dbea6b2c09d36f783` at merge base `d43ea82`; PR: `6da58875de6d3c8e91fe4001aca2d204a6d9e080` at `6da5887`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 7 s · raw samples: `result.json in the pairrun-results artifact`
</details>
