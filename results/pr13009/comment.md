<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | pan-zoom-menu | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−4% … +14%) | Inconclusive |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +4% (+6 ms) (−8% … +16%) | 21.5% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−5% … +18%) | 21.3% |
| ✅ | large-scene | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −16% (−2 ms) (−31% … +4%) | 28.8% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −3% (−5 ms) (−21% … +2%) | 18.3% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−9% … +6%) | 11.2% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−19% … +40%) | 52.8% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−20% … +4%) | 22.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−2 ms) (−1% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −5% (±0 ms) (−20% … +13%) | 27.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6f38a9a6591af414af30ff48513139ca66554675` at merge base `6f38a9a`; PR: `a50f931c944f356a1c390652342404bfbd7be687` at `a50f931`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
