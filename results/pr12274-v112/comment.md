<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | Server CPU | 11 ms | 13 ms | +6% (+1 ms) (−11% … +33%) | Inconclusive |
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +6% (±0 ms) (±0% … +11%) | Inconclusive |

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| 🟢 | large-scene | LCP | −7% (−58 ms) (−8% … −6%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | large-scene | FCP | −24% (−60 ms) (−26% … −23%) | 10.0% |
| ✅ | large-scene | TTFB | +2% (±0 ms) (−4% … +11%) | 18.0% |
| 🟢 | large-scene | Main-thread CPU | −5% (−43 ms) (−6% … −4%) | 5.0% |
| ✅ | large-scene | Server CPU | −11% (−1 ms) (−28% … +11%) | 38.9% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| 🟢 | select-move-undo | LCP | −6% (−51 ms) (−7% … −5%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | select-move-undo | FCP | −23% (−57 ms) (−25% … −22%) | 10.0% |
| ✅ | select-move-undo | TTFB | −1% (±0 ms) (−7% … +5%) | 12.6% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| 🟢 | pan-zoom-menu | LCP | −6% (−49 ms) (−7% … −5%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | pan-zoom-menu | FCP | −21% (−50 ms) (−22% … −19%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | −3% (−41 ms) (−4% … −2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −1% (±0 ms) (−22% … +14%) | 39.4% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `809df57f7f22a5f40a7b8cedc115fc494ec7a455` at merge base `809df57`; PR: `0a93a74e182292a4f25f6caa200bba3512a96761` at `0a93a74`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
