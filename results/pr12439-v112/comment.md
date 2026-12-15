<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 196 ms | 196 ms | ±0% (±0 ms) (−2% … +14%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 11 ms | 14 ms | +11% (+1 ms) (−9% … +35%) | Inconclusive |

ℹ️ Environment drift: LCP in "select-move-undo" rose with run order on both sides (τ +0.53 base, +0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −2% (−4 ms) (−21% … +2%) | 18.9% |
| ✅ | large-scene | TTFB | +3% (±0 ms) (−2% … +6%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +14% (+1 ms) (−7% … +50%) | 67.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +2% (+4 ms) (±0% … +4%) | 14.5% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−8% … +6%) | 10.2% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−14 ms) (−3% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −5% (−1 ms) (−25% … +23%) | 59.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `80d45702d6195833b6c59a7989551c2cd98b3a08` at merge base `80d4570`; PR: `b3db6262110b27620a3c66f32c930bff6517c260` at `b3db626`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 12 min 1 s · raw samples: `result.json in the pairrun-results artifact`
</details>
