<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CQmEUX_h.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CQmEUX_h.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CQmEUX_h.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CQmEUX_h.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-CQmEUX_h.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-CQmEUX_h.js` | Not compressed |
| ❔ | select-move-undo | TTFB | 1 ms | 2 ms | +6% (±0 ms) (±0% … +11%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 2× | 1× | `GET /assets/:hash.js` | Fewer requests |

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −2% (−4 ms) (−5% … +4%) | 16.8% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−11% … +3%) | 10.5% |
| ✅ | large-scene | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −1% (±0 ms) (−10% … +15%) | 26.3% |
| ✅ | large-scene | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −2% (−4 ms) (−16% … +1%) | 13.1% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−8% … +10%) | 15.4% |
| ✅ | select-move-undo | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −1% (−2 ms) (−3% … +2%) | 14.0% |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−13% … ±0%) | 10.6% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | ±0% (±0 ms) (−10% … +11%) | 17.5% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `119e50baa2bf5dd83e9aa8128b0b8e2f76a41634` at merge base `119e50b`; PR: `e15367f3e8149c0102511261526d77016297d4c2` at `e15367f`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 10 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
