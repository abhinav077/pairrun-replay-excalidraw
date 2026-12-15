<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/Assistant-SemiBold.woff2` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Errors | never | in 20 of 20 runs | `404 GET /assets/Assistant-SemiBold.woff2` | New failed response |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/Assistant-SemiBold.woff2` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Errors | never | in 20 of 20 runs | `404 GET /assets/Assistant-SemiBold.woff2` | New failed response |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/Assistant-SemiBold.woff2` | New request |
| ℹ️ | pan-zoom-menu · open the library | Requests | 1× | 0× | `GET /assets/Assistant-SemiBold.woff2` | Removed request |

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **large-scene · open the editor with a large drawing** · New failed response `404 GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New failed response `404 GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | −1% (−2 ms) (−3% … +1%) | 11.7% |
| ✅ | large-scene | TTFB | −4% (±0 ms) (−8% … +4%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | large-scene | Server CPU | −3% (±0 ms) (−22% … +21%) | 45.9% |
| ✅ | large-scene | Requests in all | 17 → 18 (see the table above) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−17% … +2%) | 12.9% |
| ✅ | select-move-undo | TTFB | ±0% (±0 ms) (−6% … +10%) | 11.6% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+6 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +13% (+1 ms) (−11% … +67%) | 87.6% |
| ✅ | select-move-undo | Requests in all | 17 → 18 (see the table above) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | −2% (−6 ms) (−19% … ±0%) | 17.5% |
| ✅ | pan-zoom-menu | TTFB | −3% (±0 ms) (−11% … +3%) | 32.5% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −6% (−1 ms) (−27% … +16%) | 54.1% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c435e421531632bec0c7dcdab18209ec7d283257` at merge base `c435e42`; PR: `242b082e7e2f841a01cc9c3a41b50b6ad2c68b88` at `242b082`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
