<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −2% (−20 ms) (−3% … −1%) | 5.0% |
| ✅ | large-scene | Server CPU | +1% (±0 ms) (−30% … +38%) | 128.6% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −2% (−19 ms) (−3% … −1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−2% … +2%) | 14.6% |
| ✅ | select-move-undo | TTFB | −6% (±0 ms) (−10% … ±0%) | 10.1% |
| 🟢 | select-move-undo | Main-thread CPU | −7% (−122 ms) (−9% … −6%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −13% (−2 ms) (−32% … +10%) | 59.4% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +2% (+4 ms) (−1% … +4%) | 13.0% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−5% … +8%) | 10.7% |
| ✅ | pan-zoom-menu | Main-thread CPU | −3% (−46 ms) (−5% … −2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−17% … +30%) | 40.6% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d32fae7370ed6cb3d1f676ea05524c39f0cc7423` at merge base `d32fae7`; PR: `c263e29d09674eb843f523eea829af182b5f574f` at `c263e29`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
