<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-fT-SNSsw.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-fT-SNSsw.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-fT-SNSsw.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-fT-SNSsw.css` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-fT-SNSsw.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-fT-SNSsw.css` | Not compressed |
| ❔ | large-scene | FCP | 156 ms | 160 ms | +5% (+7 ms) (±0% … +28%) | Inconclusive |
| ❔ | pan-zoom-menu | FCP | 154 ms | 160 ms | +5% (+7 ms) (±0% … +23%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/:hash.css` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/:hash.css` | Removed request |

…and 1 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-fT-SNSsw.css` → `packages/excalidraw/appState.ts:27` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-fT-SNSsw.css` → `packages/excalidraw/appState.ts:27` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-fT-SNSsw.css` → `packages/excalidraw/appState.ts:27` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-fT-SNSsw.css` → `packages/excalidraw/appState.ts:27` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-fT-SNSsw.css` → `packages/excalidraw/appState.ts:27` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-fT-SNSsw.css` → `packages/excalidraw/appState.ts:27` *(likely)*

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−5% … +5%) | 31.8% |
| ✅ | large-scene | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +4% (±0 ms) (−17% … +16%) | 24.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −3% (−4 ms) (−19% … +1%) | 17.1% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−7% … +13%) | 15.9% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +1% (±0 ms) (−6% … +7%) | 10.0% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | −1% (±0 ms) (−8% … +8%) | 12.8% |
| ✅ | pan-zoom-menu | Main-thread CPU | +1% (+11 ms) (±0% … +3%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | +6% (+1 ms) (−2% … +17%) | 22.2% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8aed40919454e5ccc679f6d5cada8223bff4f3f9` at merge base `8aed409`; PR: `f170b0f7e9b954430b82a3c4e5361d0614560332` at `f170b0f`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
