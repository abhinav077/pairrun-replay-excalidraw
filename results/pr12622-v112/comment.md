<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +6% (±0 ms) (±0% … +10%) | Inconclusive |

ℹ️ FCP in "select-move-undo" fell with run order on base only (τ −0.60), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−3% … +3%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +3% (+5 ms) (−17% … +15%) | 25.1% |
| ✅ | large-scene | TTFB | +6% (±0 ms) (−4% … +34%) | 34.5% |
| ✅ | large-scene | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +4% (±0 ms) (−7% … +16%) | 22.7% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +2% (+8 ms) (±0% … +5%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −6% (−11 ms) (−22% … +2%) | 22.7% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−3% … +7%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−8 ms) (−3% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −6% (−1 ms) (−18% … +6%) | 20.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +2% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −9% (−19 ms) (−22% … +2%) | 22.6% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−10% … +10%) | 15.5% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `067eca1a304fa45c6a23cbfe6e6300e497fa2a0f` at merge base `067eca1`; PR: `cd5eb853525f52241954ab2e7880b0ebcac15bd1` at `cd5eb85`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
