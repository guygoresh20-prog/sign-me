# Production fix — first real transaction (Dec 7, 2026)

## Root cause of the long customer wait (measured, not assumed)
Real document GS-261207-34603 (times from its own record + Apps Script execution log, PT):
- 3:10:01 customer's Submit reached the server → 5.1 s (lock + envelope + documents-list write + e-mail, all before answering)
- 3:10:08 the page downloaded the whole PDF **again** (3.1 s on the server)
- **3:10:11 → 3:12:10: ~2 minutes inside the customer's phone** — rebuilding the final PDF and uploading it (several MB, as text) over a mobile connection
- 3:12:10 sealing request: 16.0 s on the server (save file + 3 e-mails with the PDF attached)
- Only then did the page say "All done" → at least **2 min 25 s after the server had the signature**. Time before 3:10:01 cannot be measured (the old version did not record it).

Measured on a 7-page, 3 MB test package (desktop, fast connection), old version: open 9.3 s, Submit → "All done" **31 s**. On a phone the download/upload parts grow from seconds to minutes.

Second cause found while testing: every request shared one lock, and a request writing to Google Drive could hold it for minutes (a stuck write held it 198 s in one test run, so the other requests waited until they timed out). Activity heartbeats also used that lock.

## What changed
- **Confirm first, everything else after:** Submit saves the signature and answers right away. E-mails, the next signer's invitation and the documents list run afterwards (signerAfter). If that call gets lost, the next request from anyone using Sign Me runs it (sweep).
- **The final copy is sealed in the background** from the PDF already on the customer's device, with no second download. If the customer closes the page first, the employee app finishes it automatically (auto-finalize).
- **The lock is held only for quick work.** Drive writes happen after it is released, and documents are cached. Heartbeats use a separate lock.
- **Opening the signing page takes one request** (the document comes with it). The "opened" audit record is written without making the customer wait.
- **Repeat submissions are safe:** double clicks are ignored, a lost connection is retried, and a repeated submit gets the same answer. Only one signed copy and one set of e-mails is ever produced.
- **The page tells the truth:** "✓ Signature received", then "All required signatures are complete" only when the server confirms it, then "Completed copy created / emailed" once it really happened.

## After (live, same 7-page 3 MB package, 3 runs + 1 run through the real page)
| | Before | After |
|---|---|---|
| Button feedback | — | 2–12 ms |
| Submit → confirmation | 31 s ("All done") | **3.2–4.5 s** (median 3.4 s) |
| Signing page usable | 9.3 s | 4.6–6.5 s (one request) |
| Final copy sealed | blocked the customer | 14–20 s in the background |
| Lock timeouts in 4 runs | 1 of 2 | 0 of 4 |
Harness with a 900 ms server, phone CPU 4× slower: confirmation 1.0–1.2 s, page usable 1.5–1.7 s.

## Cook and formatting
- AI readings are suggestions: each one has Keep, Use “…”, or Clear, plus a "Keep all" bulk action. **Nothing has to be confirmed to continue.** Only the single "I checked it" box, the estimate approval and the document choice remain.
- Unresolved job-site vs contract differences no longer block preparing. They are listed on the check before sending.
- Long text formatting (in the text box toolbar): line spacing (Compact / Normal / Expanded / Double / custom), paragraph gap (none / half / full line), alignment, inner margin, font size, follow printed lines on/off. Applied the same way in the editor, preview, print, download and the signed PDF.
- Test: edited ADF wording + spacing 1.15 / half-line gap survived draft save/reopen, sending and signing; the signed PDF has the edited text, all 14 items, 12.6 pt line spacing.

## Remaining limits
- Each server call still costs ~1–3 s on Apps Script. Confirmation is 3–4 s, not 1 s. The 3 MB PDF is downloaded once when the page opens. Cloudflare Phase 1 (PERFORMANCE.md) is what gets below that.
- A real phone on a real cellular network was not tested; the phone test used CPU and network throttling.
