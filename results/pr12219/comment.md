<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DKQcGwvC.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DKQcGwvC.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DKQcGwvC.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DKQcGwvC.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DKQcGwvC.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DKQcGwvC.js` | Not compressed |
| ❔ | select-move-undo | FCP | 182 ms | 184 ms | +11% (+20 ms) (−1% … +23%) | Inconclusive |
| ❔ | select-move-undo | Server CPU | 8 ms | 8 ms | +3% (±0 ms) (−5% … +29%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |

…and 1 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-DKQcGwvC.js` → `packages/excalidraw/components/App.duplicate.ts:122` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-DKQcGwvC.js` → `packages/excalidraw/components/App.duplicate.ts:122` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-DKQcGwvC.js` → `packages/excalidraw/components/App.duplicate.ts:122` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-DKQcGwvC.js` → `packages/excalidraw/components/App.duplicate.ts:122` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-DKQcGwvC.js` → `packages/excalidraw/components/App.duplicate.ts:122` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-DKQcGwvC.js` → `packages/excalidraw/components/App.duplicate.ts:122` *(likely)*

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−17% … +2%) | 14.2% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | −2% (±0 ms) (−10% … +10%) | 20.7% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−8% … +6%) | 10.6% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −3% (−6 ms) (−19% … ±0%) | 16.9% |
| ✅ | pan-zoom-menu | TTFB | −6% (±0 ms) (−10% … +3%) | 17.4% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−4% … +7%) | 10.0% |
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
Took 10 min 8 s · raw samples: `result.json in the pairrun-results artifact`
</details>
