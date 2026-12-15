<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 200 ms | 198 ms | ±0% (±0 ms) (−3% … +24%) | Inconclusive |
| ❔ | large-scene | Server CPU | 12 ms | 13 ms | +10% (+1 ms) (−7% … +34%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 10 ms | 13 ms | +11% (+1 ms) (−5% … +34%) | Inconclusive |

ℹ️ TTFB in "pan-zoom-menu" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+6 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−7% … +7%) | 10.9% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−2% … +7%) | 15.7% |
| ✅ | pan-zoom-menu | TTFB | +2% (±0 ms) (±0% … +8%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−28% … +19%) | 56.5% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `14329f0cc95d7d075c992331d5dbfeccd9f90342` at merge base `14329f0`; PR: `ff4bf69bea420c0a4a59665c15028a5500e56d0f` at `ff4bf69`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
