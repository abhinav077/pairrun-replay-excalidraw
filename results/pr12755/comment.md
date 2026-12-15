<!-- pairrun -->
## pairrun · ✅ 22 passed

ℹ️ TTFB in "select-move-undo" fell with run order on base only (τ −0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −4% (−6 ms) (−20% … +3%) | 22.5% |
| ✅ | large-scene | TTFB | +5% (±0 ms) (−3% … +13%) | 12.9% |
| ✅ | large-scene | Main-thread CPU | −1% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −8% (−1 ms) (−19% … −1%) | 15.6% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−3 ms) (−20% … +4%) | 22.9% |
| ✅ | select-move-undo | TTFB | −3% (±0 ms) (−9% … ±0%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−6 ms) (−3% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−8% … +11%) | 15.1% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−1 ms) (−20% … +3%) | 19.6% |
| ✅ | pan-zoom-menu | TTFB | +3% (±0 ms) (±0% … +6%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −1% (±0 ms) (−12% … +9%) | 18.0% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |

Changed files no flow loaded: `packages/excalidraw/subset/woff2/woff2-loader.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3f0d4468246d63712ec20c6f1d0ff45c2cb05b3d` at merge base `3f0d446`; PR: `4784d50c5157b41e3b4a7b27f7530770e95fb192` at `4784d50`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
