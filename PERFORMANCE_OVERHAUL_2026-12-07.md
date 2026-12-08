# Sign Me — fundamental performance overhaul: findings and decision (S20, Dec 7 2026)

All numbers measured on the live system today (fictional test documents, 7-page 3 MB package like a real Full Contract + ADF + Finance Ack).

## Where the time goes (measured)
| Operation | Server time | User waits | Where it goes |
|---|---|---|---|
| Any call, even empty | 0.2–0.4 s | **0.9–1.3 s** | Apps Script web-app overhead (fixed, ~0.8 s per call) |
| Send (store the 3 MB package) | 7.9–14.4 s | **9.7–16.8 s** | Google Drive: folder + 3 MB file + record. E-mails are already moved out (they were another ~10 s) |
| Open signing page (3 MB) | 2.5–4.6 s | **4.6–6.5 s** | PDF read from Drive, sent as text (+33 %) |
| Signature confirmation | 2.1–3.5 s | **3.2–4.5 s** | lock + record + Drive write |
| Sealing final copy (background) | 12–20 s | 0 (background) | 3 MB upload as text + Drive file + e-mails |
| First open of a template | 3–4 s | **4–5 s** | 3.4 MB PDF through Apps Script |
| Cached screens / typing / dragging | — | 1–7 ms / 1 ms / 60 FPS | already instant (browser cache) |

Load test (cached reads, same time): 1 / 10 / 25 / 50 / 100 users → p50 1.2 / 1.2 / 1.2 / 1.2 / 1.3 s, p95 1.2 / 2.4 / 1.6 / 1.8 / 1.9 s, 0 errors. Reads scale; **the per-call floor does not go down**. Writes share one lock (now held only ~0.1–0.3 s per write, never during Drive writes).

## Verified root cause
The browser side is already fast. Everything slow is **Google Apps Script + Google Drive**: ~0.8 s fixed cost per call, and 8–15 s to store or read a multi-MB PDF through a script as text. That is why earlier caching and code changes could not reach the targets. More tuning on this stack will not fix it.

## Targets vs this stack
Met: button < 100 ms, typing < 50 ms, cached navigation < 200 ms, cached dashboard < 500 ms, cached template < 1 s, 60 FPS, signature confirmation < 3 s at p50 on a good day (p95 4.5 s).
**Not met (stack limit):** send ack < 3 s (9.7–16.8 s), signing page usable < 2 s (4.6–6.5 s), first PDF page < 1 s for a never-opened template, initial load on a new computer < 2 s.

## Decision: move documents and the API to Cloudflare, in parallel, nothing irreversible
| | Now (Apps Script + Drive) | Cloudflare Workers + R2 + D1 |
|---|---|---|
| Call overhead | ~0.8–1.2 s | edge, typically < 0.1 s |
| 3 MB PDF in/out | 8–15 s through the script | the browser uploads/downloads it **directly** to storage (no text conversion, no script in the middle) |
| Database | JSON files in Drive + script properties | SQLite (D1) with indexes |
| Background jobs | none (workarounds) | Queues / scheduled jobs |
| Cost | free | Workers free tier, or Paid from **$5/month**; R2 storage $0.015/GB-month (first 10 GB free); D1 rows read $0.001/million |

Expected after Phase 1 (to be proven with the same tests): send ack ~1–2 s, signing page usable ~1–2 s on a normal connection, confirmation < 1 s.

### Plan
1. **Build in parallel** (production untouched): Worker API + R2 bucket + D1 database; same screens, switched by a setting per company/user.
2. **Copy, don't move:** all documents, envelopes, templates, packages, KB, drafts, accounts copied to R2/D1; Drive stays the archive and keeps getting a copy of every signed PDF.
3. **Dual-run test** with fictional data: full end-to-end flow (upload → Cook → edit → preview → send → sign → seal → e-mail), plus 1/10/25/50/100-user load tests, desktop + throttled phone.
4. **Switch** new documents to the new path; links already sent keep working on the old path until signed.
5. **Rollback:** one setting sends everything back to Apps Script; Drive copies mean no data is lost either way.
E-mail stays on the company Gmail through Apps Script, called in the background, until a dedicated mail service with the company domains is approved (that also fixes the From address, R-001).

### Needed from Guy (cannot be done for him)
- Create a Cloudflare account (email + password are yours) and add a payment method (R2 requires one even on the free tier).
- Approve this plan. After that, everything is done in your signed-in browser; no passwords or keys are typed by me.
