<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−5% … +7%) | 12.7% |
| ✅ | large-scene | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | +8% (+1 ms) (−14% … +56%) | 60.1% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−4 ms) (−3% … −1%) | 10.0% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−8% … +5%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +7% (+1 ms) (−3% … +16%) | 16.8% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−10 ms) (−3% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−14 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −4% (±0 ms) (−16% … +11%) | 33.8% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a7d07429540eb10bde81ba6fdede83060373bacd` at merge base `a7d0742`; PR: `5ef5a9e21c6ad5182a4890dac063465e49a682aa` at `5ef5a9e`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
