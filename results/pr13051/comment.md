<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | FCP | 170 ms | 174 ms | +2% (+4 ms) (−2% … +28%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 10 ms | 11 ms | +7% (+1 ms) (−1% … +15%) | Inconclusive |

ℹ️ Environment drift: LCP in "large-scene" fell with run order on both sides (τ −0.51 base, −0.59 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "large-scene" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "select-move-undo" fell with run order on base only (τ −0.64), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "pan-zoom-menu" fell with run order on both sides (τ −0.47 base, −0.55 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ FCP in "pan-zoom-menu" fell with run order on base only (τ −0.64), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−11% … +14%) | 28.8% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −1% (−2 ms) (−22% … +3%) | 23.4% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−8% … +3%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−5% … +15%) | 21.9% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−3% … +10%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +5% (+1 ms) (−3% … +13%) | 14.5% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d5782723c875712c1ec543f1fd3709d2ef1c2a76` at merge base `d578272`; PR: `9cd4c156eb4269c1d726d237ef3843eb87b67c9b` at `9cd4c15`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
