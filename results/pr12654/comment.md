<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | Server CPU | 10 ms | 10 ms | +8% (+1 ms) (−3% … +21%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 168 ms | 166 ms | +1% (+2 ms) (−3% … +24%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−4% … +7%) | 19.9% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−3% … +10%) | 28.9% |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +4% (±0 ms) (−2% … +13%) | 14.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−4% … +4%) | 10.7% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−9% … +3%) | 11.7% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (−3% … +10%) | 16.7% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −2% (±0 ms) (−12% … +9%) | 22.7% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c6875eef03099e72fa3664cfe672c73b6bd4d4fc` at merge base `c6875ee`; PR: `69175e0b45dd067917a11c10fc4cdca156744d4a` at `69175e0`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
