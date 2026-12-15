<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 2× | `GET /assets/:hash.js` | More requests |
| ❔ | large-scene | Server CPU | 10 ms | 9 ms | −1% (±0 ms) (−12% … +44%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 182 ms | 186 ms | +13% (+24 ms) (±0% … +24%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-jdYiPokc.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-jdYiPokc.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-jdYiPokc.js` | Removed request |

📍 **large-scene · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/fonts/Fonts.ts:48` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/fonts/Fonts.ts:48` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · More requests `GET /assets/:hash.js` → `packages/excalidraw/fonts/Fonts.ts:48` *(likely)*

ℹ️ LCP in "pan-zoom-menu" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "pan-zoom-menu" fell with run order on PR only (τ −0.64), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −2% (−4 ms) (−19% … +2%) | 20.1% |
| ✅ | large-scene | TTFB | +3% (±0 ms) (−4% … +11%) | 12.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +2% (+4 ms) (−1% … +5%) | 11.0% |
| ✅ | select-move-undo | TTFB | −1% (±0 ms) (−13% … +11%) | 15.9% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −5% (±0 ms) (−18% … +7%) | 21.4% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−22% … +7%) | 26.3% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0f3633f4350490bd84ed4ff43b7e39d48b913636` at merge base `0f3633f`; PR: `69da488a8a2dbc1ca8f2fe92e98d16a700ac6a87` at `69da488`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 7 s · raw samples: `result.json in the pairrun-results artifact`
</details>
