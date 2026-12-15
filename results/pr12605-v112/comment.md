<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | large-scene | Server CPU | 10 ms | 11 ms | +16% (+2 ms) (+4% … +35%) | Inconclusive |
| ❔ | pan-zoom-menu | Server CPU | 9 ms | 8 ms | +3% (±0 ms) (−6% … +21%) | Inconclusive |

ℹ️ LCP in "select-move-undo" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−20% … +5%) | 23.2% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +7%) | 10.6% |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −9% (−15 ms) (−22% … +3%) | 23.7% |
| ✅ | select-move-undo | TTFB | −6% (±0 ms) (−11% … +3%) | 18.7% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −6% (−1 ms) (−22% … +8%) | 33.2% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−5% … +2%) | 14.1% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +7%) | 14.7% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |

Changed files no flow loaded: `packages/excalidraw/components/Minimap/minimap-controller.chunk.ts`, `packages/excalidraw/components/Minimap/minimap-shared.chunk.ts`, `packages/excalidraw/components/Minimap/minimap-worker.chunk.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b9c960475ee003419a43ee5e4c90dc1763081931` at merge base `b9c9604`; PR: `4c17d3c4271302b984af3dbabe243e603966d743` at `4c17d3c`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
