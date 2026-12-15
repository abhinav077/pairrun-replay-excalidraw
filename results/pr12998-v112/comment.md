<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +6% (±0 ms) (±0% … +20%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −2% (−10 ms) (−6% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−18% … +22%) | 25.5% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +7%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | Server CPU | +3% (±0 ms) (−9% … +23%) | 26.1% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−18% … +25%) | 24.9% |
| ✅ | select-move-undo | TTFB | −2% (±0 ms) (−7% … +3%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−14 ms) (−4% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −2% (±0 ms) (−12% … +13%) | 24.7% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−19% … +4%) | 20.6% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+9 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −10% (−1 ms) (−23% … +6%) | 26.6% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `715ae052fe58682f3ad9d69667af442681fee103` at merge base `715ae05`; PR: `1e176a575c6d861cf8dce00fa77850cbc9ecff1a` at `1e176a5`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
