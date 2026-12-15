<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DVBXYQYQ.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DVBXYQYQ.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DVBXYQYQ.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DVBXYQYQ.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DVBXYQYQ.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DVBXYQYQ.js` | Not compressed |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-DVBXYQYQ.js` → `packages/element/src/bounds.ts:721` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-DVBXYQYQ.js` → `packages/element/src/bounds.ts:721` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-DVBXYQYQ.js` → `packages/element/src/bounds.ts:721` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-DVBXYQYQ.js` → `packages/element/src/bounds.ts:721` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-DVBXYQYQ.js` → `packages/element/src/bounds.ts:721` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-DVBXYQYQ.js` → `packages/element/src/bounds.ts:721` *(likely)*

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−8% … +3%) | 21.0% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | +8% (+1 ms) (−12% … +31%) | 54.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−4 ms) (−6% … +3%) | 15.7% |
| ✅ | select-move-undo | TTFB | +3% (±0 ms) (−3% … +8%) | 12.6% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (−6 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−29% … +27%) | 77.9% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +1% (+2 ms) (−3% … +4%) | 18.2% |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−29% … +41%) | 59.5% |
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
Took 11 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
