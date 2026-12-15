<!-- pairrun -->
## pairrun · ❔ 4 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | select-move-undo | FCP | 184 ms | 184 ms | +2% (+4 ms) (−1% … +19%) | Inconclusive |
| ❔ | select-move-undo | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−3% … +15%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 7 ms | 10 ms | +18% (+1 ms) (+1% … +37%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 11 ms | 11 ms | +9% (+1 ms) (−1% … +27%) | Inconclusive |

ℹ️ Environment drift: LCP in "large-scene" fell with run order on both sides (τ −0.67 base, −0.66 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "select-move-undo" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "pan-zoom-menu" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −3% (−5 ms) (−19% … ±0%) | 17.5% |
| ✅ | large-scene | TTFB | −6% (±0 ms) (−11% … ±0%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | large-scene | Server CPU | −8% (−1 ms) (−18% … +5%) | 16.6% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−1 ms) (−16% … +3%) | 16.3% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `afb09343b671c1a784a46f01e38ce1a9fcfcfff8` at merge base `afb0934`; PR: `dc34a8a36dce7d3f2ada1003ca673df401ecc4c6` at `dc34a8a`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
