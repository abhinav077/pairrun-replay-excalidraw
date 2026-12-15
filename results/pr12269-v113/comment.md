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

ℹ️ Environment drift: LCP in "large-scene" fell with run order on both sides (τ −0.49 base, −0.59 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "large-scene" fell with run order on both sides (τ −0.49 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "select-move-undo" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "pan-zoom-menu" fell with run order on both sides (τ −0.64 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ FCP in "pan-zoom-menu" fell with run order on PR only (τ −0.48), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | large-scene | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | large-scene | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | large-scene | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | large-scene | TTFB | −3% (±0 ms) (−9% … +2%) | 10.0% |
| ✅ | large-scene | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | large-scene | Server CPU | +3% (±0 ms) (−9% … +19%) | 26.6% |
| ✅ | large-scene | Requests in all | 17 → 18 (see the table above) | any change in every run |
| ✅ | select-move-undo | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | select-move-undo | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | select-move-undo | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | select-move-undo | TTFB | −4% (±0 ms) (−10% … +5%) | 15.5% |
| ✅ | select-move-undo | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | select-move-undo | Server CPU | +5% (+1 ms) (−17% … +31%) | 39.8% |
| ✅ | select-move-undo | Requests in all | 17 → 18 (see the table above) | any change in every run |
| ✅ | pan-zoom-menu | LCP | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | pan-zoom-menu | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | pan-zoom-menu | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | pan-zoom-menu | TTFB | −2% (±0 ms) (−7% … +6%) | 14.3% |
| ✅ | pan-zoom-menu | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | pan-zoom-menu | Server CPU | −14% (−2 ms) (−25% … +2%) | 32.2% |
| ✅ | pan-zoom-menu | Requests in all | 18, unchanged (every run) | any change in every run |
| ✅ | large-scene | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c435e421531632bec0c7dcdab18209ec7d283257` at merge base `c435e42`; PR: `242b082e7e2f841a01cc9c3a41b50b6ad2c68b88` at `242b082`. Started with plain commands; the side not being measured was paused.
Third parties blocked on both sides: 2 domains (`excalidraw.nyc3.cdn.digitaloceanspaces.com`, `scripts.simpleanalyticscdn.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "large-scene" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Took 11 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
