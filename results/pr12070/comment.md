<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DuvnVacU.js` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DuvnVacU.js` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DuvnVacU.js` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DuvnVacU.js` | Not compressed |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/index-DuvnVacU.js` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/index-DuvnVacU.js` | Not compressed |
| ❔ | pan-zoom-menu | FCP | 134 ms | 140 ms | +3% (+4 ms) (−5% … +28%) | Inconclusive |
| ℹ️ | large-scene · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | select-move-undo · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | pan-zoom-menu · open the editor with a large drawing | Requests | 3× | 2× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | −2% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−14% … +26%) | 26.2% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−9% … +4%) | 10.3% |
| ✅ | large-scene | Main-thread CPU | −2% (−11 ms) (−5% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −2% (±0 ms) (−11% … +12%) | 20.9% |
| ✅ | large-scene | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | select-move-undo | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | −8% (−17 ms) (−23% … +4%) | 27.4% |
| ✅ | select-move-undo | TTFB | −2% (±0 ms) (−6% … ±0%) | 10.0% |
| ✅ | select-move-undo | Main-thread CPU | −1% (−9 ms) (−2% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −1% (±0 ms) (−11% … +10%) | 21.5% |
| ✅ | select-move-undo | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | TTFB | ±0% (±0 ms) (−6% … +3%) | 11.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −2% (±0 ms) (−9% … +6%) | 13.8% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `13543586b0bc90bccf5f96eba4a6ccd67a6ff009` at merge base `1354358`; PR: `14b5b054716f5a624ab5d20e6ddc09752dadfb1e` at `14b5b05`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 9 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
