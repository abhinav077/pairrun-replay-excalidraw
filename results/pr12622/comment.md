<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DlIy-nGY.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DlIy-nGY.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DlIy-nGY.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DlIy-nGY.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DlIy-nGY.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DlIy-nGY.js` | Not compressed |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-c_NszRrP.js` | Removed request |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-c_NszRrP.js` | Removed request |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 1× | 0× | `GET /assets/index-c_NszRrP.js` | Removed request |

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/index-DlIy-nGY.js` → `packages/excalidraw/actions/actionCanvas.tsx:135` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/index-DlIy-nGY.js` → `packages/excalidraw/actions/actionCanvas.tsx:135` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/index-DlIy-nGY.js` → `packages/excalidraw/actions/actionCanvas.tsx:135` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/index-DlIy-nGY.js` → `packages/excalidraw/actions/actionCanvas.tsx:135` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/index-DlIy-nGY.js` → `packages/excalidraw/actions/actionCanvas.tsx:135` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/index-DlIy-nGY.js` → `packages/excalidraw/actions/actionCanvas.tsx:135` *(likely)*

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−5% … +3%) | 18.5% |
| ✅ | large-scene | TTFB | −2% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−8% … +7%) | 18.0% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−3% … +6%) | 16.3% |
| ✅ | select-move-undo | TTFB | −1% (±0 ms) (−9% … +6%) | 11.7% |
| ✅ | select-move-undo | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −7% (−1 ms) (−19% … +6%) | 21.8% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (±0 ms) (−3% … +3%) | 16.2% |
| ✅ | pan-zoom-menu | TTFB | +4% (±0 ms) (−3% … +13%) | 14.3% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−15% … +11%) | 24.7% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `067eca1a304fa45c6a23cbfe6e6300e497fa2a0f` at merge base `067eca1`; PR: `cd5eb853525f52241954ab2e7880b0ebcac15bd1` at `cd5eb85`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
