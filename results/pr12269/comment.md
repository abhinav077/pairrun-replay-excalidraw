<!-- pairrun -->
## pairrun · ⚠️ 11 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |
| ⚠️ | large-scene · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/Assistant-SemiBold.woff2` | New request |
| ⚠️ | large-scene · open the editor with a large drawing | Errors | never | in 20 of 20 runs | `404 GET /assets/Assistant-SemiBold.woff2` | New failed response |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |
| ⚠️ | select-move-undo · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/Assistant-SemiBold.woff2` | New request |
| ⚠️ | select-move-undo · open the editor with a large drawing | Errors | never | in 20 of 20 runs | `404 GET /assets/Assistant-SemiBold.woff2` | New failed response |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Requests | 0× | 1× | `GET /assets/:hash.css` | New request |
| ⚠️ | pan-zoom-menu · open the editor with a large drawing | Compression | not requested | not compressed | `GET /assets/:hash.css` | Not compressed |

…and 6 more in the raw results.

📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **large-scene · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **large-scene · open the editor with a large drawing** · New request `GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **large-scene · open the editor with a large drawing** · New failed response `404 GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New request `GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **select-move-undo · open the editor with a large drawing** · New failed response `404 GET /assets/Assistant-SemiBold.woff2` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · New request `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
📍 **pan-zoom-menu · open the editor with a large drawing** · Not compressed `GET /assets/:hash.css` → `excalidraw-app/components/ExcalidrawPlusPromoBanner.tsx:23` *(likely)*
…and 1 more causes in the raw results.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | ±0% (±0 ms) (−2% … +3%) | 10.4% |
| ✅ | large-scene | TTFB | ±0% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | ±0% (±0 ms) (−13% … +30%) | 62.1% |
| ✅ | large-scene | Requests in all | 17 → 18 (see the table above) | any change in every run |
| ✅ | select-move-undo | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | select-move-undo | TTFB | +3% (±0 ms) (−5% … +12%) | 23.0% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | select-move-undo | Server CPU | −2% (±0 ms) (−25% … +39%) | 61.4% |
| ✅ | select-move-undo | Requests in all | 17 → 18 (see the table above) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | pan-zoom-menu | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −8% (−1 ms) (−30% … +7%) | 36.7% |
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
