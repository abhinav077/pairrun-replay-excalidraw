<!-- pairrun -->
## pairrun · ✅ 22 passed

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −3% (−6 ms) (−7% … ±0%) | 10.0% |
| ✅ | large-scene | TTFB | +3% (±0 ms) (±0% … +7%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −7% (−1 ms) (−15% … +6%) | 25.6% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−9 ms) (−3% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−4% … +4%) | 11.4% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−6% … +7%) | 10.7% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +5% (±0 ms) (−7% … +21%) | 24.4% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−4 ms) (−2% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +2% (+3 ms) (−3% … +12%) | 13.7% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−7% … +8%) | 10.4% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +6% (+1 ms) (−6% … +17%) | 18.2% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `09aabed44bc9490dd9dae2d885d925c78c4656c8` at merge base `09aabed`; PR: `bbbddf8324522aa75d63d23f2c1ec27a0f5cea41` at `bbbddf8`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
