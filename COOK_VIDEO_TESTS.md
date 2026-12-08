# Cook + job-site video — live end-to-end tests (2026-12-07, backend v32–v35)

All data fictional (customer "Avery Testcase", "FICTIONAL TEST CONTRACTOR"). Videos made for the test: illustrated job-site scenes + recorded voice, 28 s and 23 s MP4. Run on the live system (real Whisper in the browser, real AI on the server).

## Verified provider capability
- Claude API accepts images and PDFs; it does **not** take audio or video. So speech is transcribed **in the browser** (open Whisper model via transformers.js, runs in a background worker, model downloaded once and cached), and key frames are taken in the browser. The video file itself is never uploaded.

## Test 1 — roofing example from the spec (contract + walk-through video)
Contract (handwritten): main house tear-off, underlayment, 30-yr architectural shingles, chimney flashing, haul away. Video: "replacing the shingles on the main house · the garage roof is not included · this section has damaged plywood · the existing gutters will remain · also replacing the flashing around the chimney".
- Transcript: word-perfect, with timestamps.
- Result scope: roofing lines from the contract, chimney flashing kept, **EXCLUSIONS: detached garage roof not included; existing gutters remain**.
- Damaged plywood: **not added**; flagged "Extra work — not in the contract, confirm?" with links to 0:14 and 0:18.
- Employee ticks "Agreed with the customer": plywood repair line added (3/3 runs after the v34 word check + automatic retry).
- Price $18,400 / down $1,000 unchanged.
- Time: video analysis ~25 s on the computer; contract + video + writing ~35 s on the server; re-write after a decision ~18 s.
- Screens stayed responsive during analysis: tab switches 8–23 ms, longest main-thread stall 7 ms.

## Test 2 — contradiction + unauthorized additions (multi-product)
Contract says "garage roof NOT incl.". Video says "we are also doing the garage roof", "we will replace the plywood", "we will paint the fascia boards white".
- Garage: shown as **Different from the contract** (contract vs video, with timestamp). Nothing decided automatically. "Prepare the documents" is blocked until it is answered.
- Plywood and fascia painting (a second product, painting): flagged as extra work, **not added**.
- Chose "The contract is right" → scope keeps "The garage roof is not included".
- Prepared the real documents: contract filled (price, down payment, scope). Final PDF checked: scope on page 1, **EXCLUSIONS continued on page 4**. Nothing lost.

## With vs without video (same contract)
| | Without video | With video |
|---|---|---|
| Garage exclusion | missing | "The detached garage roof is not included" |
| Gutters | not mentioned | "existing gutters remain" |
| Damaged plywood | never surfaced | flagged for confirmation, with the moment in the video |
| Work items | same 5 | same 5 (nothing invented) |

## Fixes made during testing
- Frames were wrong on some recorder files when jumping inside the video → frames are now taken by playing the video through once, fast and muted.
- A confirmed extra item was sometimes left out by the writer → the server now checks the text word by word and retries once; anything still missing is shown as a warning.
- A contradiction was listed twice → listed once, as a difference to decide.
