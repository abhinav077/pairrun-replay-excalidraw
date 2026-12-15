<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+4 ms) (−1% … +4%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −3% (−5 ms) (−19% … +2%) | 18.0% |
| ✅ | large-scene | TTFB | −2% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−12% … +6%) | 17.5% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−5 ms) (−17% … +1%) | 16.5% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−13% … +8%) | 16.8% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −6% (−1 ms) (−20% … +8%) | 23.6% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−10% … +13%) | 17.4% |
| ✅ | pan-zoom-menu | TTFB | −5% (±0 ms) (−9% … ±0%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −7% (−1 ms) (−15% … +3%) | 14.8% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b714097a2e8a52e8365d22c951cdf863d773f298` at merge base `b714097`; PR: `bcb16b7d62e8a390900b06013de8db6b5ce187ad` at `bcb16b7`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 1 s · raw samples: `result.json in the pairrun-results artifact`
</details>
