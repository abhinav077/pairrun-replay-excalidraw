<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−3% … +11%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 152 ms | 152 ms | +5% (+7 ms) (−6% … +25%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+1 ms) (−3% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +2% (+3 ms) (−5% … +11%) | 19.1% |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −1% (±0 ms) (−14% … +11%) | 21.4% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−3% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−17% … +7%) | 22.4% |
| ✅ | select-move-undo | TTFB | −8% (±0 ms) (−16% … +2%) | 16.2% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−16 ms) (−3% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +5% (±0 ms) (−4% … +14%) | 18.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (−3% … +12%) | 20.5% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −6% (−1 ms) (−15% … +4%) | 22.9% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `32aa2a4ea624e55f08c81da8466be9680751f715` at merge base `32aa2a4`; PR: `d25826da4f2691e935c2ff6112cdfe017f8b0b88` at `d25826d`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
