# Sign Me — MASTER_TASKS.md (permanent source of truth)

**Rules.** Every new instruction is an addition, not a replacement, unless Guy says so. Read this file before starting work; update it before ending a session. Nothing is "DONE" without a test.

**Status key:** `NOT STARTED` · `PARTIAL` · `BROKEN` · `UNTESTED` (built, not verified) · `DONE` (built + tested + deployed) · `BLOCKED` (needs Guy / outside dependency).
**Priority key:** P0 critical (security, stability, speed, document/financial accuracy, signature authorization, company identity) · P1 core workflows · P2 intelligence/automation · P3 usability · P4 final verification · P5 training video.

**Current version:** backend Apps Script deployment v54 · frontend: "S25: whole-video coverage, server transcription, employee decisions" (GitHub Pages) · file updated 2026-12-08 PT.

## Sources recovered
| Src | File / message | Date |
|---|---|---|
| S1 | "Complete Application Upgrade & Master Development Instructions" (workflow steps 1–11, tests 1–17) | Dec 4 |
| S2 | "Master Requirements, Full Application Audit & Final Upgrade" (workflows A–C, tests 1–18) | Dec 4 |
| S3 | "Critical Missing Feature — Automatic Field Detection, Placement & Population" | Dec 4 |
| S4 | "Complete Master Development Instructions — PDF corrections" (workflows A–C, tests 1–24, P0/P1/P2 lists) | Dec 4 |
| S5 | "V14 Complete Master Development Instructions" (sections 1–68) | Dec 5 |
| S6 | "Critical P0 Bug — Intelligent Signer Role Recognition" (tests A–F) | Dec 5 |
| S7 | "Cook Me a Printed Contract + Company Knowledge Base" (tests A–J) | Dec 5 |
| S8 | "Smart Automatic Email Message Generation" (sent twice) | Dec 6 |
| S9 | "Complete Professional Employee Training Video" | Dec 6 |
| S10 | "V16 Critical Stabilization and Performance Correction" | Dec 6 18:30 |
| S11 | "Complete System Optimization … and Official Employee Training Program" (77 sections) | Dec 6 21:38 |
| S12 | "Document Preview, Printing and Company Signature Automation" | Dec 6 21:40 |
| S13 | "Complete Retroactive Audit, Requirement Recovery" | Dec 6 21:55 |
| S15 | "Official Complete Employee Training Video" (start video now) | Dec 6 22:16 |
| S16 | "SIGN ME — CRITICAL PERFORMANCE OVERHAUL" (P0 above everything) | Dec 7 09:56 |
| S17 | "ADMIN — EMPLOYEE ACTIVITY & PRODUCTIVITY DASHBOARD" + historical charts extension | Dec 7 09:56 |
| S18 | "MULTIMODAL AI CONTRACT PREPARATION & JOB SITE VIDEO ANALYSIS" (Cook + video/audio/photos) | Dec 7 13:56 |
| S19 | "CRITICAL REAL-WORLD PRODUCTION FEEDBACK" (first real transaction) | Dec 7 16:03 |
| S20 | "CRITICAL PERFORMANCE FAILURE — MANDATORY FULL ARCHITECTURAL OVERHAUL" | Dec 7 16:51 |
| S14 | Chat messages (Hebrew): lead upload/mic, AI drafter, Drive import, signing logic photos, preview/print + company signature, master task file | Dec 4–6 |
| **Missing** | **"V15 Master Development Instructions"** is referenced by S10 but no V15 file is in this workspace. If it was a separate message, please resend it. | — |

---

## PERMANENT ENGINEERING STANDARD (S32–S45, 2026-12-10) — see CLAUDE.md §4–6 and docs/agents/
Guy's 13 directives (autonomous real-world testing, massive testing, package recognition, 24/7 operation, visual self-inspection, autonomous intelligence core, cognitive core, high-performance engine, continuous evolution, multi-agent court, virtual company, self-optimizing engineering) are consolidated into CLAUDE.md, with role files in docs/agents. Every substantive requirement is kept below.
| ID | Src | Requirement | Status | Where | Test | Needs Guy |
|---|---|---|---|---|---|---|
| R-490 | S32 | Run the real patio-room case (lead card + handwritten agreement + video + screenshots) through the live app with sanitized data, end to end on desktop and mobile; independent reference understanding of the video; classify each miss by source; send the test package + signed PDF to the internal test address | BLOCKED | docs/agents/production-employee.md | — | The materials did not arrive with the message (text files only); internal test email address |
| R-491 | S33/S35 | Massive meaningful testing: adversarial cases, parallel where safe; every defect becomes a regression test; quality gates before deploy | PARTIAL (43 harness suites; gate is manual) | tests/ | — | — |
| R-492 | S34 | Automatic document recognition → company templates → required documents added from confirmed facts (finance, 65+, credit card, ADF, change order) → de-duplicated, ordered package; per-company configurable rules | NOT STARTED (ckChoices recommendations exist) | docs/agents/package-builder.md | — | Confirm each company's rules (which documents are required when) |
| R-493 | S36/S37 | Real-time visual self-inspection of the rendered PDF + safe auto-correction (baseline, size, overflow→ADF) + re-render to verify, bounded; independent multimodal inspector | PARTIAL (integrity check, pre-send QC, line measuring) | docs/agents/document-qa.md | t40, t42 | — |
| R-494 | S35/S37/S41 | Scheduled cloud tasks: nightly regression run + morning report | BLOCKED | — | — | Needs the tests in a private repo the scheduled session can clone |
| R-495 | S35/S41 | 15-minute live health checks | BLOCKED | — | — | Not possible from the cloud: the network allowlist blocks script.google.com / github.io and the minimum interval is ~1 h. Needs either allowed domains (Settings → Capabilities) or the desktop app |
| R-496 | S35 | In-app employee feedback button with technical context | NOT STARTED — conflicts with S39/S43 "no new user-facing features"; needs Guy's decision | — | — | Decision |
| R-497 | S37/S39/S43 | Learn from employee corrections: log what employees change after the AI (fields moved, sizes, documents added, scope edits) without personal data; find recurring patterns; promote only verified fixes | NOT STARTED | — | — | — |
| R-498 | S39 | Golden dataset (verified real cases, sanitized; separate train/eval), baseline measurements, automated evals (Promptfoo-style), KB hybrid retrieval, structured product relationships, confidence calibration, shadow testing. DSPy/Langfuse/Promptfoo only with measured benefit | NOT STARTED | docs/agents/video-ai.md | — | Verified real examples |
| R-499 | S38 | High-performance engine: benchmark Gemini 4 Argon/Neon, gpt-transcribe, TwelveLabs Pegasus; parallel critical path; direct cloud upload; cost table 30 s–30 min; targets 90 s video 10–25 s, full flow 20–45 s | PARTIAL (S26/S30 pipeline, timings) | AI_ENGINES.md | t41 | GEMINI_API_KEY, OPENAI_API_KEY; any paid infrastructure |
| R-500 | S42/S43 | Independent review ("court") for important changes; case history in MASTER_TASKS | DONE (as a process) | docs/agents/court.md | — | — |
| R-501 | S40/S41 | Persistent memory and checkpoint so any new session resumes: CLAUDE.md, CHECKPOINT.md, MASTER_TASKS.md, docs/agents (in the repo); src/ and tests/ | PARTIAL — the instructions are in the repo; publishing sources and tests to the PUBLIC repo was blocked (sensitive) | repo | clone check | A private repo for src/ and tests/ |
| R-502 | S45 | Optimize the engineering process itself: deterministic scripts, parallel safe tests, model routing, measure tests/hour and time-to-fix | PARTIAL | CLAUDE.md §6 | — | — |

### Automation
- Nightly regression scheduled task: NOT configured yet (R-494). It will clone the private source repo, rebuild, run the harness, and report; it will never deploy and never touch the live app or customers.
- A 15-minute or hourly live health check is not configured (R-495).

## P0 — DOCUMENT POPULATION AND FORMATTING (S31, 2026-12-10, four screenshots)
| ID | Src | Requirement | Status | Where | Test | Needs Guy |
|---|---|---|---|---|---|---|
| R-480 | S31 §2,3 | Root cause of tiny text + text struck through by printed lines (HIC, ADF, Finance name): MY S27 editor change made every field a CSS size container, so text size AND row positions were measured against the field instead of the page (rows drift onto the lines). Removed. The signed PDF was never affected (it draws in PDF points). | DONE (site) | Admin.html CSS | t39 #0 (390/820/1300), t42 7–8 | — |
| R-481 | S31 §1 | ADF in the package → the full scope only on the ADF; every other description box says "Please see attached Additional Description Form" (no duplicate). Without an ADF: overflow → ADF added automatically, or flagged. | DONE (site) | adfRefer, Prepare | t42 3 | — |
| R-482 | S31 §2 | Long-text boxes without saved line positions: the page is drawn and the printed lines measured on load; every row sits on its line. | DONE (site) | loadDoc → autoLines | t42 6–7 | — |
| R-483 | S31 §4 | New keys Finance Company, Amount Financed, Finance Months, APR, Monthly Payment. AI reads them only as written (Amount Financed never calculated); fallback parse of the written terms; Review screen "Financing" section; missing ones flagged when financed. | DONE (v54 + site) | cookRead_ schema, finOf, cookShow | t42 2,4 | — |
| R-484 | S31 §5 | Salesperson Name / Registration from the original/lead (never the logged-in employee); Review screen "Salesperson"; flagged when missing. | DONE (v54 + site) | cookRead_, cookShow | t42 5 | — |
| R-485 | S31 §7 | Deterministic mapping: unkeyed blanks get their key from the printed label before/after them (Finance Company:, Amount Financed:, __ Months, __ APR, __ Monthly Payment, advised by __ representative/salesperson, Registration No.). Verified against the live Prestige Finance Ack + Senior templates' layout. | DONE (site) | labelKeys | t42 1 | — |
| R-486 | S31 §9 | Pre-send check: empty required data (customer, price, salesperson, financing) → one decision each (fill in / send empty on purpose); text that does not fit; Amount Financed > Contract Amount. Integrity (logo) check from S29 still blocks. | DONE (site) | sendCheck | t42 9 | — |
| R-487 | S31 §6 | One transaction record: S.info is the single source; every field with the same key is synced (syncKey); new keys join it. Full "protected manual value" model = not built yet. | PARTIAL | S.info/syncKey | — | — |
| R-488 | S31 §11 | Six-page regression with fictional data (HIC, ADF, Finance Ack, Senior, Notice, Arbitration) — after screenshots; t29 full flow incl. final signed PDF passes. Live real-device test of the full package with Guy's templates still to do. | PARTIAL | t42, t29 | t42 10/10 | real-device check |
| R-489 | S31 §10 | No slowdown: label mapping uses the PDF text already loaded; line measuring only for pages whose long-text box has no saved lines. | DONE | — | — | — |

## P0 — VIDEO PROCESSING TOO SLOW (S30): 90-second video took ~7 minutes
| ID | Src | Requirement | Status | Where | Test | Needs |
|---|---|---|---|---|---|---|
| R-470 | S30 | Measured cause (server log, 2026-12-10 17:39–17:45): 3 long Claude Opus calls in a row — 145 s (contract reading + understanding), 72 s (full second reading for a closer look), ~100 s (write → check → fix); browser video analysis before that. Not frozen, no retries. | DONE (diagnosis) | executions log | — | — |
| R-471 | S30 | Contract read while the video is still being analysed (pre-read, cached, reused) | DONE (v53 + site) | cookPreRead, ckPreRead | t41 1 | — |
| R-472 | S30 | Closer look = focused patch of the unclear moments (small answer) instead of a full second reading | DONE | cookUnderstand_ (draft) | t41 2,5 | — |
| R-473 | S30 | Concise understanding output (output length is the main time cost) | DONE | UNDERSTAND_TASK step 8 | — | measure live |
| R-474 | S30 | Draft shown right after writing; independent check + fix run after it; sending waits for the check; employee edits are never overwritten | DONE | cookCheck, ckCheckRun, sendCheck | t41 3 | — |
| R-475 | S30 | Every stage timed (media, contract wait, understand, closer look, write, check) and kept with the result | DONE | CK.stages, AI_TIMES | t41 4 | — |
| R-477 | S30 | Measured live (v53, synthetic 18–25 s videos, media cached): S1 draft 68 s / all done 97 s (was 83 s); S5 draft 91 s / 132 s (was 224 s); S7 draft 84 s / 122 s (was 120 s). Stages: contract read 3 s (pre-read), understand 33–41 s, closer look 15–22 s, write 21–31 s, check+fix 29–41 s (after the draft). Quality kept (S5 underlayment + gutters protected; fixes applied). | DONE (measured) | — | live | — |
| R-476 | S30 | Targets 30 s→<15 s, 90 s→<30 s, 5 min→<60 s, 10 min→<120 s | OPEN | — | — | Opus at its default effort cannot write+understand in 30 s; the realistic path to these targets is Gemini (fast native video) for understanding — needs GEMINI key |

## P0 — PRODUCTION FEEDBACK (S28) + MISSING LOGO IN EXECUTED CONTRACT (S29)
| ID | Src | Requirement | Status | Where | Test | Needs |
|---|---|---|---|---|---|---|
| R-460 | S29 | Missing logo + contractor block on HIC page 1 (GS-261210-6F69F). ROOT CAUSE: the template has a hidden design layer ("Layer 2", OFF in the original) with a white box over the logo; joining documents into a package dropped the layer settings, so the box became visible. FIX: hidden-layer content removed before joining (single documents too) | DONE (live) | Common dropHiddenLayers / cleanLayers / mergePdfs | t40 7/7; live check on the real HIC + ADF templates: white box gone, logo kept | — |
| R-461 | S29 §4 | Integrity check: every prepared page compared with its original; ink missing outside fields → sending blocked with page + reason | DONE (live) | Admin integrityCheck, sendBtn | t40 3–5 | — |
| R-462 | S29 §3 | Audit of all templates (40: Prestige 19, Target 14, Goresh 7): 7 Prestige templates have hidden layers (HIC, HIC 65+, Full Contract ×2, HIC FULL 2, Notice of Cancellation, Arbitration); stored files intact; all now safe when joined | DONE | live audit | — | — |
| R-463 | S29 §5 | Signed GS-261210-6F69F is NOT modified (fingerprint kept). Correction = send the (now fixed) package again for new signatures, referencing the original | OPEN | — | — | Guy decides; Claude never sends to customers |
| R-464 | S28 §1 | Mercedes: Change Order / HIC print-send-email formatting errors | BLOCKED | — | — | the screenshots (not received) |
| R-465 | S28 §2 | Company countersignature after the customer (statuses Awaiting Customer / Awaiting Company / Partially Signed / Fully Executed; "Sign on behalf of company" from Documents) | OPEN | — | — | which mode the employee used (company e-sign link works: GS-261210-6F69F was countersigned that way) |
| R-466 | S28 §3, S29 §6 | SMS "Text messages are not set up yet": Twilio account + number + A2P 10DLC registration missing (code path verified in harness) | BLOCKED | SMS_GUIDE.md | t33 36/36 (simulated) | Guy: Twilio setup + real-phone test |
| R-467 | S28 §4 | Read-only locked text (employee / signer / locked), enforced on the server, lock icon, AI never overwrites | OPEN | — | — | — |
| R-468 | S28 §5 | Editor: only active field highlighted, Clean View | DONE (S27) | — | t39 | — |

## P0 — DOCUMENT EDITOR: ONLY THE ACTIVE FIELD (S27, employee feedback)
| ID | Src | Requirement | Status | Where | Test | Needs |
|---|---|---|---|---|---|---|
| R-450 | S27 §1 | Unselected fields: transparent, thin outline, real text visible; no toolbar / signer list / delete / resize handle | DONE | Admin CSS #vNew .f | t39 1,2 | — |
| R-451 | S27 §1 | Selected field: highlight + type + signer + delete + resize; another field or outside click clears it at once | DONE | selField | t39 3,5,6 | — |
| R-452 | S27 §2 | Toolbar goes where it covers the fewest fields (above / below / right / left); text settings bar likewise; phone: controls dock at the bottom, off the document | DONE | tabPlace, editBox | t39 4,10 (desktop ≤1 neighbour in the 18-pt schedule rows) | — |
| R-453 | S27 §3 | Same for every field type (text, long text, signature, initials, name, date, checkbox, sign+name+date, read-only, auto, AI) | DONE | renderFields | t39 | — |
| R-454 | S27 §4 | Clean View toggle (desktop button + phone menu), instant, no PDF reload | DONE | #cleanBtn | t39 7,8 | — |
| R-455 | S27 §6 | Selecting = class change only (no server call, no re-render for non-text fields); overlays never in PDFs | DONE | selField | t39 9, t29 PDF | — |
| R-456 | S27 §7 | Schedule of Progress Payments reproduced (9 dense rows), before/after desktop + phone | DONE | Editor_before_after.png | t39 at 390 / 820 / 1300 px: 11/11 each | Guy: check on his phone |

## P0 — MULTI-ENGINE VIDEO INTELLIGENCE (S26) — supplements S24/S25
| ID | Src | Requirement | Status | Where | Test | Needs |
|---|---|---|---|---|---|---|
| R-440 | S26 §13 | Engine per role, changeable in Script properties; model record per analysis in document history | DONE (code) | aiEngines, gemPick_, adminCreate | t38 | — |
| R-441 | S26 §2,3 | Original video to Gemini (direct from browser, relay fallback), Gemini 4 Argon, agentic mode (static/hybrid selectable) | BUILT | vidUpload*, vidAnalyze, medGem | t38 11/11, t38b | GEMINI key, Argon access |
| R-442 | S26 §4 | Independent OpenAI transcription (gpt-transcribe; gpt-4o-transcribe deprecated 2027-02-26), real piece times | BUILT | asrOpenAI | t38 | OPENAI key |
| R-443 | S26 §5 | Cross-engine reconciliation in Claude (compare, never trust one, ask with both versions) | DONE (code) | UNDERSTAND_TASK step 0, siteBundle_ | t38 | real-video proof |
| R-444 | S26 §8 | Independent verification by Gemini against the original video; Claude check if Gemini fails | BUILT | cookVerify_ | t38 | keys |
| R-445 | S26 §15 | Cost per 1/5/10/20/30 min + monthly 100/500/1000 (estimates) | DONE (estimate) | AI_ENGINES.md | — | measure with keys |
| R-446 | S26 §14 | Benchmark A/B/C/D on the same real videos incl. unseen | BLOCKED | — | — | keys + real videos (R-409) |
| R-447 | S26 §12 | Phone only uploads/reviews; analysis on servers | DONE when keys are in | medGem, asrOpenAI | t38 | keys |

## P0 — PROFESSIONAL-GRADE VIDEO INTELLIGENCE OVERHAUL (S25) — continues S24
| ID | Src | Requirement | Status | Where | Test | Needs |
|---|---|---|---|---|---|---|
| R-420 | S25 §5 | Whole-video coverage: every ~2.7 s of a 20-min video (was gaps up to ~2 min) as timed 3×3 overview sheets + key moments + closer look | DONE (site + v50) | medFrames, siteBundle_ | t35: 437 moments, max gap 2.8 s, 4-s glimpse at 18:40 caught | — |
| R-421 | S25 §4,6 | Server-side speech recognition (Gemini, strongest model auto-selected), pieces cut at pauses, 3 in parallel, speakers, original language + English, browser Whisper only as fallback | BUILT, waiting for key | siteTranscribe, medAudioServer | t36 (mocked service) PASS, fallback PASS | R-410 key |
| R-422 | S25 §13 | No forced agreement with the AI: only critical open points need one decision each (keep contract / I changed it / AI misread); major points are information; every decision written to the document history | DONE (site + v50) | sendCheck, adminCreate | t34 15/15 | — |
| R-423 | S25 §11 | 7-pass pipeline: source analysis → structured ledger → reasoning (2 passes, closer look) → writing → independent audit vs. original evidence (now incl. overview sheets) → correction → deterministic checks (numbers, coverage) | DONE | Code.gs | bench | — |
| R-424 | S25 §16 | Realistic evaluation: real videos (noise, accents, Hebrew/Spanish, long, late instructions) with estimator reference | BLOCKED | — | — | R-409 videos |
| R-425 | S25 §14 | Backend source safe: Code.gs versioned outside the public repo (local backups v42–v50); public repo holds only built pages | DONE | — | — | — |
| R-426 | S25 §5 | Phones: very large videos decoded in pieces (AudioDecoder) — iPhone Safari support to verify on a real iPhone | UNTESTED | medAudioStream | — | Guy's iPhone test (R-370) |
| R-428 | S25 §10 | Writer spells out the standard steps instead of "per the company's standard scope"; no contradictory wording ("existing new") | DONE (v51) | cookWrite_ rule 14 | S5 re-run 4/4, S1 9/9 | — |
| R-430 | Guy | One entry point: remove "Paste a lead card", Cook handles lead cards (customer only, no scope) | DONE | Admin cookLeadOnly | t37 8/8 | — |
| R-429 | Guy | Video loading too slow / did not finish | PARTLY DONE: 2.5× faster live; failure cause unknown | medProcess | live 10-min: 70 s | Guy: device + message on screen |
| R-427 | S25 §4 | Native video model comparison (Gemini video+audio vs. our pipeline) on the real set | BLOCKED | — | — | R-409, R-410 |

## P0 — AI VIDEO COMPREHENSION (S24) — understand meaning, not just words
| ID | Src | Requirement | Status | Where | Test | Needs |
|---|---|---|---|---|---|---|
| R-400 | S24 | Understanding before writing: project model (areas, components), statement ledger (agreed / proposed / corrected / conditional), resolved references, scope include/exclude/keep | DONE (v45–v49) | Code.gs cookUnderstand_ | bench S1–S7 | — |
| R-401 | S24 | Strongest available reasoning model for understanding + writing (Claude Opus 5.5), fallback model on refusal | DONE | REASON_MODEL_, ai_ | probe + bench | — |
| R-402 | S24 | Rewatch: second, closer pass on unclear moments (denser frames) | DONE | medCloser + 2nd cookUnderstand | bench | — |
| R-403 | S24 | Independent verification of the written scope against the original evidence, one automatic fix pass | DONE | cookVerify_, cookCompose | bench | — |
| R-404 | S24 | Questions with options instead of guesses; answers feed the rewrite | DONE | siteHtml, ckRedo | t-harness | — |
| R-405 | S24 | Knowledge Base used as a standard to adapt ("our regular roofing job without gutters") | DONE | rule (11)(13) | bench S5 | — |
| R-406 | S24 | Contract-vs-site difference or open verification point can never be sent silently: send needs an explicit tick | DONE (site) | Admin sendCheck | t34 11/11 | — |
| R-407 | S24 | Benchmark: 7 scenarios incl. 1 unseen holdout, synthetic spoken video, stricter gold (differences must reach the decision step) | DONE | COOK_V2_EVAL.md | v2 7/7, v1 5/7 | — |
| R-408 | S24 | Native-video model comparison (Gemini video+audio vs frames+transcript) | BLOCKED | — | — | Gemini API key (R-410) |
| R-409 | S24 | Acceptance on REAL job-site videos reviewed by a construction professional, incl. unseen holdouts | BLOCKED | — | — | 5–10 real videos + the correct scope for each (Guy / estimator) |
| R-410 | S24 | Gemini API key in Script properties (GEMINI_API_KEY) — Guy pastes it himself | BLOCKED | — | — | Guy |

## P0 — TEXT MESSAGE (SMS) DELIVERY (S23)
Guy 2026-12-08: "Send via: Email / Text Message (SMS)", email default, per-signer choice, phone from Customer information / lead card, auto text (no AI), one signing request across both channels, company identity, delivery history, resend, Twilio, costs, async, mobile + desktop, tests, training.
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-380 | S23§1,§9 | "Send via" in the final check: Email / Text / both, per signer; email default; choice remembered; desktop + phone | DONE | Admin.html SV | — | t33 UI-desk + UI-phone 1–6 |
| R-381 | S23§2 | Mobile number filled from Customer information (Phone), editable, validated (US 10 digits or +country) | DONE | SV.e164 / phoneE164_ | — | t33 #6, UI 3 |
| R-382 | S23§3 | Short personal text without AI: first name, document, company, link; editable; segment count | DONE | SV.auto / smsText_ | — | t33 #3, #4, UI 2 |
| R-383 | S23§4 | Same personal link in email and text; signing through either updates the one request | DONE | one token per signer | — | t33 #4, #10 |
| R-384 | S23§5 | Every text names the sending company; another company's name in the text stops the send; optional sending number per company | DONE | smsText_, TWILIO_FROM_<CO> | — | t33 #7 |
| R-385 | S23§6 | Documents: channel chips + History (emailed, texted, delivered/failed, opened, signed, completed); resend by email / text / both; repeat within 2 min refused | DONE | dBadges, showHistory, adminResend | — | t33 #8, #9, UI 7–9 |
| R-386 | S23§7 | Twilio integration server-side; token stored on the server only, never returned | DONE (code) | smsSend_, adminSmsSettings | **Guy: Twilio account + payment + A2P 10DLC registration + number; then paste SID/token/number in Team → Text messages** | t33 #1 |
| R-387 | S23§8 | Sending never waits for texts; real status shown after | DONE | invite pending task, adminSentState | — | t33 UI 4 |
| R-388 | S23 | Text-only signers: code by text, signed copy link by text, download from the same link | DONE | signerSendCode, finalize_, signerSignedCopy | — | t33 #10c–d |
| R-389 | S23 | Works before Twilio is ready: "Text it from my phone" opens the phone's Messages app with the text + link | DONE | smsHref | — | screenshot |
| R-390 | S23 | Real-carrier test with an authorized test phone | OPEN | — | after R-386 | — |
| R-391 | S23 | Training: SMS_GUIDE.md | DONE | repo | video chapter after R-390 | — |

## P0 — MOBILE-FIRST REDESIGN (S22) — critical production issue, same top level as S21
Guy's phone screenshots (2026-12-07): squeezed tabs overlapping, folder buttons covering names, editor toolbar filling the screen. Full spec: "SIGN ME — CRITICAL MOBILE UX FAILURE" (26 sections).
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-360 | S22§1,§23 | Audit every screen at 320–1366 + landscape; automatic checks for overflow, overlap, spilled/clipped text, small touch targets | DONE | t31.py (13 sizes × 20 screens) | real-device pass by Guy | mob/final report: before 139 problems at 393 px → 0 |
| R-361 | S22§3 | Phone navigation: compact header + bottom bar (New, Templates, Documents, More) + More sheet (Team, KB, Activity, password, sign out) | DONE (harness) | Admin.html MOB | live check on phone | screenshots |
| R-362 | S22§4,§5 | Editor: no toolbar until a document is open; one compact row (Add field sheet, AI sheet, undo/redo, ⋯ actions, Send); sections above the pages fold away | DONE (harness) | #mbar, sheets | — | t31 editor/sheet screens; t29 + t30m pass |
| R-363 | S22§7 | Template library: folder icon, name, count, ⋯ menu (Upload here, Rename, Delete); packages wrap; selection bar compact | DONE (harness) | renderTpls | — | screenshots 320–768 |
| R-364 | S22§6 | Customer info first, right keyboards (tel, email, decimal), autofill hints | DONE | kbdAttr | — | — |
| R-365 | S22§8,§9 | Cook on phone: Take photo / Record video / Gallery buttons (camera), full-height sheet | DONE (harness) | ckCap | real-phone camera test | t32: full phone flow Cook → review → prepare → draft → send → customer signs with guide bar → final PDF, all checks pass |
| R-366 | S22§10 | Long text: settings bar docked at the bottom, full-screen editor | DONE (harness) | editBox, #fsM | keyboard behaviour on a real phone | screenshots |
| R-367 | S22§11 | Touch: bigger drag tab, resize dot, remove button | DONE | coarse-pointer CSS | — | — |
| R-368 | S22§13 | Customer signing on phone: bottom guide "Sign here (1 of 3)" in reading order → opens the pad; Finish; dialogs as bottom sheets | DONE (harness) | Sign.html guide() | — | sign_* screenshots |
| R-369 | S22§14,§15 | KB, Team, Activity usable on phone (tables become labelled cards) | DONE (harness) | CSS + table labels | — | screenshots |
| R-373 | S22§23 | Live check with real data at phone width (inside the owner's Chrome, 393 px) | DONE | live site | — | 0 problems on New, Templates (all folders open), Documents, Team, KB, Activity |
| R-370 | S22§17 | Real devices: Samsung/Pixel/iPhone, Safari iOS, installed app, large system font | OPEN | — | needs Guy's phones (emulation only so far) | — |
| R-371 | S22§24 | Screen recording of the deployed mobile app | OPEN | — | after Guy's phone check | — |
| R-372 | S22§26 | Training materials after the mobile version is verified | NOT STARTED | — | after R-370 | — |

## P0 — MAXIMUM PERFORMANCE, ZERO QUALITY COMPROMISE (S21) — single highest priority, continuous loop
Guy: "תשבור את השיאים של עצמך ב100%" — every speed record must halve, with no lower-quality model, no skipped page/content, no weaker validation/security. Loop: measure → optimize → test → repeat.
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-350 | S21 | Customer sees page 1 at once | DONE | v41–v42: sharp page-1 preview (1700 px) stored at send; full document replaces it; Finish enabled only after full load | — | live: 4.3 s → 1.3–2.6 s (3 runs, 5.4 MB doc) |
| R-351 | S21 | Send acceptance halved | PARTIAL | v42–v43: envelope created in one Drive call, no folder search, one property write, SHA-256 in the browser (server re-checks the stored file right after) | server 13.4 → 7.0–8.6 s; rest is Drive storing the file (3.5–4.8 s) → R-343 | live 3 runs |
| R-352 | S21 | Keep quality equal | DONE | fingerprint double-checked; preview never used for signing or the final PDF | — | t29: final PDF, spacing, edited wording, all 14 items |
| R-353 | S21 | Next loop: pre-upload the PDF while the employee reviews; Cook timings; editor FPS on long docs | OPEN | — | — | — |

## P0 — FULL ARCHITECTURAL OVERHAUL (S20) — single highest priority; noncritical features paused
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-340 | S20§2,§13 | Measure every bottleneck (live), p50/p95, load 1–100 users, slow-request log | DONE | PERFORMANCE_OVERHAUL_2026-12-07.md, diag() | — | live tables |
| R-341 | S20§8 | Sending: accept first, invitations after, real delivery status, no duplicates | DONE (on current stack) | adminCreate/adminAfter/adminSentState | ack still 9.7–16.8 s = Drive storing 3 MB → R-343 | live 3 runs |
| R-342 | S20§9 | Customer signing fast + durable | PARTIAL | v36–v39 | confirm 3.2–4.5 s, open 4.6–6.5 s → R-343 | live |
| R-343 | S20§3 | New backend: Cloudflare Workers + R2 (direct uploads/downloads) + D1, built in parallel, data copied, rollback switch | BLOCKED | plan in PERFORMANCE_OVERHAUL | Guy: Cloudflare account + payment method + approval (R-204) | — |
| R-344 | S20§5,§18 | All acceptance targets met and proven live | OPEN | — | after R-343 | — |
| R-345 | S20§6 | Video: direct resumable upload to storage, durable server-side processing | PARTIAL | today: on-device processing, nothing uploaded, UI never blocked (8–23 ms) | server-side processing needs R-343 | COOK_VIDEO_TESTS.md |
| R-346 | S20§14 | Load tests 1/10/25/50/100 users incl. writes, signing, AI, video | PARTIAL | reads done | write/signing/AI load on new backend | live reads table |
| R-347 | S20§19 | Training materials after stable version | NOT STARTED | — | after R-344 | — |

## P0 — Production feedback, first real transaction (S19) — top priority
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-330 | S19§1,§16 | Root cause of the 6–7 min wait, from real logs | DONE | PRODUCTION_FIX_2026-12-07.md | — | doc 34603 timeline + execution log |
| R-331 | S19§2 | Confirm the signature at once; e-mails / next signer / list / sealing afterwards, durable (sweep + auto-finalize) | DONE | signerSubmit, signerAfter, sweep_, autoFinalize | — | live 3.2–4.5 s; t30 page closed → finished by employee app |
| R-332 | S19§3 | No duplicates (double click, retry, reload) | DONE | SUBMITTING guard, idempotent submit/finalize | — | t29 triple click → 1 signature, 1 set of e-mails; t30 duplicate finalize |
| R-333 | S19§4-5 | Signing page faster; truthful states; targets | PARTIAL | signerOpen+doc, envelope cache, lock-free reads | Apps Script floor: 3–4 s confirm, 4.6–6.5 s open with 3 MB → Cloudflare (R-204) | live table in report |
| R-334 | S19§16 | Lock never held during Drive writes; heartbeats on their own lock | DONE | withLock_/persistEnv_, actBeat | — | 0 lock timeouts in 4 live runs (was 1 of 2) |
| R-335 | S19§6-9 | AI suggestions optional (Keep / alternative / Clear / Keep all); employee wording is the source of truth | DONE | cookShow | — | t29 step 1 |
| R-336 | S19§10-15 | Line spacing, paragraph gap, alignment, margin, font size, printed lines on/off; same everywhere; edits preserved | DONE | Common layout, editBox | — | t29 steps 2–5; sample PDF |
| R-337 | S19§18 | Full regression incl. mobile, multi-signer, interrupted | PARTIAL | t29, t30, t30m | Real phone on cellular not tested | harness + live |

## P0+ — Performance overhaul (S16, highest priority, above all other work)
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-300 | S16 | Live profiling: cold/warm, p50/p95 for every API call, load, tab switch, template open, dashboard | DONE | PERFORMANCE.md | — | before/after tables, server-time field `ms` |
| R-301 | S16 | Instant screen/company switching: stale-while-revalidate for every list, persisted for the window | DONE | Admin.html DC cache, loaders | — | live 1–7 ms per switch (5 rounds); t27 0–5 ms with 900 ms server |
| R-302 | S16 | Fewer round-trips: batch lists, dedupe in-flight calls | DONE | Code.gs `batch`, Admin `run` | — | live: bootstrap + 1 batch after sign-in; t27 calls list |
| R-303 | S16 | Targets (button, typing, nav, template, dashboard, load, PDF, FPS, AI) | PARTIAL | — | First template download 4–5 s and first sign-in up to 2.7 s = Apps Script floor → R-304 Phase 1 | PERFORMANCE.md §4 |
| R-304 | S16 | Architecture decision + migration plan, no irreversible change | PARTIAL / BLOCKED | PERFORMANCE.md §5 | Guy approves Cloudflare Phase 1 + opens account (R-204) | proof: adminList 243 ms server vs 1,077 ms round trip |
| R-305 | S16 | Before/after proof, deploy verified improvements | DONE | v31 backend + commit v31 | — | PERFORMANCE.md |

## P1+ — Employee activity dashboard (S17)
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-310 | S17 | Live status per employee | DONE | Activity → Right now | — | t27 live rows; refresh every 30 s |
| R-311 | S17 | Time: connected/active/idle (5 min), sessions, first/last; multi-tab dedupe | DONE | ACT tracker (leader tab) + actBeat | — | t27: 2 tabs → 1 heartbeat |
| R-312 | S17 | Meaningful actions | DONE | run() wrapper + preview/print/download/draft hooks | — | t27 timeline: sent, printed, AI |
| R-313 | S17 | Reports + CSV | DONE | Activity tab | — | t27 by employee/department/company, CSV |
| R-314 | S17 | Timeline + charts + month-over-month + comparisons | DONE | Activity tab | — | t27 daily/weekly/monthly bars, ▲69% MoM, timeline |
| R-315 | S17 | Privacy, admin-only, notice, light heartbeat | DONE | actOwner_, NOTICE | — | t27: employee blocked 'Owner only.', notice shown once |

## P1+ — Cook: job-site video + multimodal (S18)
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-320 | S18§1 | One upload area: contract photos/PDF, site photos, videos (MP4/MOV), audio, notes — mixed | DONE | Admin Cook | — | live tests 1–2 (contract + video in one upload) |
| R-321 | S18§2,§10 | Video: Whisper transcription in a background worker + key frames (scene change, pointing words, coverage) on the computer; progress chip; resume after reload; limits shown (20 min/video, 6 files); never cut; large files read piece by piece | DONE | Admin MED | Large-file (>600 MB) path built, tested only with the forced flag on small files | COOK_VIDEO_TESTS.md; UI 8–23 ms during analysis |
| R-322 | S18§3-4,§8 | Combine contract + KB + video + notes; contract = truth; extras need confirmation; conflicts asked and block Prepare; KB applicability reported; no inferred measurements | DONE | Code.gs cookSite_/cookWrite_ | — | test 1 (plywood flagged), test 2 (garage conflict, fascia paint) |
| R-323 | S18§7 | Internal sources: contract item, video m:ss (click opens the video at that moment), photo, KB record, note; transcript view | DONE | siteHtml | — | live |
| R-324 | S18§9 | Scope into documents / continuation page / ADF; review, edit, preview, print, download, save, send | DONE | ckUse (existing flow) | — | test 2: final PDF has EXCLUSIONS on page 4 |
| R-325 | S18§11 | Video stays on device; frames + transcript in company Drive folder 'Job site evidence', deleted after 30 days (owner can change: cookSettings) | DONE | Code.gs siteSave_/sitePurge_ | Owner screen for the retention setting not built (server setting exists) | — |
| R-326 | S18§12 | E2E tests incl. with vs without video | DONE | COOK_VIDEO_TESTS.md | Test videos are illustrated scenes, not real job footage — a real phone walk-through should be tried by Guy | live |
| R-327 | S18§13 | Training materials | PARTIAL | COOK_VIDEO_GUIDE.md | Training video chapter to be recorded with a real walk-through | guide written |

## P0 — Critical
| ID | Src | Requirement | Status | Where | Remaining / blocker | Test evidence |
|---|---|---|---|---|---|---|
| R-001 | S1,S4,S5§54-55,memory | Clients must never see the behind-the-scenes Google account as sender. Emails use company name + company Reply-To | **PARTIAL / BLOCKED** | Code.gs `send_`, `reply_` | Display name and Reply-To are correct, but the actual From address is still the storage account. Needs Gmail "Send mail as" aliases for each company address + Gmail permission. **BLOCKED on Guy** (verification codes arrive in each company inbox; OAuth consent). Fallback to the storage address for Reply-To removed in v30. | t3 mails: name + replyTo correct |
| R-002 | S4,S5§52,S1 T10 | Signing without mandatory verification code (optional code toggle) | DONE | Sign.html, `vfy` | — | t3, t21 sign without code |
| R-003 | S5§61,S11§32 | Security audit: tokens, permissions, sessions, rate limits, owner-only admin | PARTIAL | Code.gs | Full review pending (R-090) | login lockout exists (8 tries) |
| R-004 | S5§62,S12§6 | Audit records: document events, signer auth, consent, device, hashes; company signature use | DONE | envelope events, certificate page, use log | — | t23 audit shows "Company signature applied" |
| R-005 | A6,S10 | Signer cannot change sender-filled values | DONE | Sign.html + signerSubmit (v24) | — | t3 |
| R-006 | S5§50,S11§26,S1 T6 | Deterministic money: original, change, revised, paid, balance; test 17,366 − 16,366 = 1,000, paid 1,000, balance 0 | DONE | Admin `calcMoney` | — | t24: screen 1,000.00 / 0.00; final PDF shows 17,366.00, -16,366.00, 1,000.00, 1,000.00, 0.00; wrong balance typed by hand is flagged |
| R-007 | S6 | Signer roles never default to customer; company/contractor areas never given to customer; ambiguous → review (red) | DONE | `assignRoles`, review flag | — | t20 roles; earlier S6 tests |
| R-008 | S12§6 | Saved company signature only for allowed users; owner controls; never auto-sign customer/tenant | DONE | coProfileList/repCheck_ | — | t23 |
| R-009 | S12§6 | Change after signature application invalidates it | DONE (by design) | applied only at Preview/Print/Send time | — | t23 |
| R-010 | S10§1,S5§4-19,S11§3-5 | Speed: measured, cached, no lag | PARTIAL | caches, prefetch, cached JSON | Apps Script floor ~0.9 s per call; editor 60 FPS drag not yet measured (R-141) | tplList 1.4–2.8 s→0.85–1.1 s; repeat package open 0.5 s, 0 calls |
| R-011 | S11§6 | No cross-company leaks; selected company controls sending | DONE | company select; sending refused when the company has no client email (v30) | — | t23 check screen shows company + reply-to |

## P1 — Core workflows
| ID | Src | Requirement | Status | Where | Remaining | Test |
|---|---|---|---|---|---|---|
| R-020 | S4,S5§3 | Login screen, placeholder @goresh, sign-in every open | DONE | Admin login | — | earlier sessions |
| R-021 | S1,S2,S5§20 | Three company workspaces (logos, emails, templates, packages, KB) | DONE | companies_, logos | — | t15–t20 |
| R-022 | S5§24,S3 | Customer information first; shared across documents | DONE | `#infoF`, syncKey | — | t3, t21 |
| R-023 | S3,S5§25-33 | Auto field detection, placement, population, signer assignment (incl. scanned pages via AI) | DONE | autoDetect, aiPage | Re-run S3 acceptance test in final regression | t15–t17 |
| R-024 | S3§10,S5§33 | Save approved template configurations; reuse for next customer | DONE | tplSave/tplUpdate | — | t3, earlier |
| R-025 | S5§34-35,S1 T3 | Packages: select several, order, save, reuse | DONE | TPL.picked, pkgSave | Preview of package = Preview button | t21 |
| R-026 | S5§36-42,S4 | Long text: lines alignment, baseline, fit, overflow, continuation page, ADF | DONE | textHtml, preparePdf `cont` | — | t3 (lines), t21 (ADF) |
| R-027 | S5§43,S4 | One rendering engine for screen and PDF | DONE | Common drawField | — | t3 final PDF |
| R-028 | S5§51,S6 | Multiple signers, roles, signing order | DONE | `seq`, roles | — | t20 |
| R-029 | S5§56,S8 | Automatic email message per document type, editable, company branding, subject | DONE | DOCT/autoMsg | — | t3 subject "Change Order for Your Review" |
| R-030 | S5§57,S11§31 | Pre-send quality check: company, sender, recipients, documents, amounts, signers, dates | DONE | "Check before sending" screen | — | t3, t21, t23, t25 go through it |
| R-031 | S5§58 | Undo / Redo in the editor | DONE | ↶ ↷ buttons, Ctrl+Z / Ctrl+Y, 100 steps | — | t25: add→undo→redo→delete→Ctrl+Z |
| R-032 | S5§59,S12 | Draft saving (auto, no lag) + reopen | DONE | drafts in browser storage | Drafts live on one computer (documented) | t23 |
| R-033 | S5§60,S11§29 | Document history: status, remind, resend, void, download, search, filters (300 latest) | DONE | Documents tab | "Duplicate" deliberately not built: a sent PDF holds the previous customer's data — use the template or package again instead | t25 search/filter |
| R-034 | S11§11 | Checkbox field type | DONE | ☑ Checkbox tool; sender ticks now or signer ticks | — | t25: both ticks in the signed PDF |
| R-035 | S12§1-2 | Preview / Print / Download PDF without sending; package as one PDF | DONE | Preview modal | — | t23 + live |
| R-036 | S12§3-5,§7 | Company profile + representatives + auto company fields + saved signature/initials + replace/blank/e-sign | DONE | Team → Company profile | Guy enters real details (R-200) | t23 |
| R-037 | S5§53,S11§30 | Mobile signing | DONE | Sign.html | — | t26: iPhone size 390 px, no sideways scroll, finger-drawn signature + initials, finished |
| R-038 | S5§63 | Reliability / error handling (clear errors, retries) | PARTIAL | run() errors | Review in R-090 | — |
| R-039 | S5§64,S13§6 | Preserve accounts, templates, packages, KB, documents | DONE so far | backups Code_v*.gs, Admin_v*.html | Continue | — |
| R-040 | A1-A3, S14 | Lead box upload/drag/mic; AI document drafter | DONE | v21-v22 | — | t18, t19 |
| R-041 | S14 | Drive import of clean documents per company; signing logic from signed examples | DONE | v23 | — | template audit |
| R-042 | S12§2 | Printing/downloading never marks a document as signed | DONE | no record created | — | t23 |

## P2 — Intelligence and automation
| ID | Src | Requirement | Status | Where | Remaining | Test |
|---|---|---|---|---|---|---|
| R-060 | S7,S10§3-7,S11§14-22 | Cook: intelligent reading, per-product knowledge, professional writing, no invented obligations, no AI notes in contract | DONE (quality limited by KB) | cookRun | Wording depends on approved standards (R-064) | 5 fictional contracts, real AI |
| R-061 | S10§9,S11§15 | Cook simple steps, inline uncertain values, approval next to the button | DONE | cookShow | — | t21 |
| R-062 | S10§10,S11§23 | Recommend package / template automatically | DONE | ckChoices | — | t21 (financed) |
| R-063 | S10§11,S11§24 | Scope lands in contract description box or ADF; verified in PDF | DONE | ckUse | — | t21 signed PDF |
| R-064 | S10§5,S11§18-20 | KB audit + approval of 45 master scope sheets | **BLOCKED** | KB | Guy approves (or tells me to) | audit: 57 records, 1 approved |
| R-065 | S11§17 | Missing standards: Decks, Doors, Termite | NOT STARTED | KB | Draft records for approval | — |
| R-066 | S10§12 | Cook faster (fewer AI calls) without losing checks | PARTIAL | cookRun cache | Evaluate single AI call | 11–26 s |
| R-067 | S10§8 | Handwriting: preprocessing, original kept, missing ADF flagged, >8 pages | DONE | toJpeg enhance, 30 pages | — | t22 |
| R-068 | S7 tests A–J | Cook test set | PARTIAL | — | Interior paint, flooring, roofing, windows, plumbing, electrical, cancellation, lease still to run (R-143) | 5 done |
| R-069 | S5§44-49,S2 C | AI assistant, lead card (deterministic first), AI privacy/cost limits | PARTIAL | aiExtract, AI_N limit | Deterministic phone/email/address before AI (R-070) | — |
| R-070 | S11§8 | Paste lead card: no AI when simple extraction is enough | NOT STARTED | pasteGo | Regex pass first | — |
| R-071 | S12§3 | Rep profile: license, address, phone per company | DONE | coProfileSave | — | t23 |
| R-072 | S12§6 | Signature limits per document type / extra approval | NOT STARTED | — | Build after P1 | — |
| R-073 | Target HIC | Company name area not tagged automatically | NOT STARTED | template | Tag manually | — |

## P3 — Usability
| ID | Src | Requirement | Status | Remaining |
|---|---|---|---|---|
| R-080 | S5§2,S11§1,S10§15 | Keep it simple; no needless buttons | ONGOING | Review toolbar after R-031/R-034 |
| R-081 | S11§11 | Field editing across zoom/screen sizes accurate | PARTIAL | positions are page fractions (zoom-safe); verify at 2 window sizes in final regression |
| R-082 | S2 | Template categories per company (Goresh rental, construction) | DONE | — |

## P4 — Final verification
| ID | Requirement | Status |
|---|---|---|
| R-090 | Full security + reliability review (S5§61-63, S11§32) | NOT STARTED |
| R-140 | Money test in every money template | NOT STARTED |
| R-141 | Editor drag/resize FPS measurement; long-use slowdown check | DONE (drag 61 FPS, 0 ms long tasks — t26; typing 1 ms/key, 120 fields redraw 3–4 ms — tp.py) |
| R-142 | Mobile signing test | DONE (t26) |
| R-143 | Full contract test set S11§34 (17 types) with PDFs checked | PARTIAL |
| R-144 | All earlier acceptance tests (S1 T1–17, S2 T1–18, S3, S4 T1–24, S6 A–F, S7 A–J) re-run on final version | NOT STARTED |
| R-145 | Implementation + test report with before/after numbers | PARTIAL |

## P5 — Training video (only after P0–P4)
| ID | Src | Requirement | Status |
|---|---|---|---|
| R-160 | S9,S11§36-78,S12§9,S13§9,S15 | One new MP4, real recording of latest app, all chapters, business logic, all documents, departments, KB masterclass, preview/print/company signature | PARTIAL — v2 video delivered 2026-12-06 (47:49, 31 chapters + opening). Gaps listed in SIGN_ME_Training_coverage_and_production.md: not all 40 real templates opened one by one; KB-improvement example explained not shown (no approved standards yet); inbox not shown; Completion + mistakes as exercises. Recorded in the training copy (same code) — the live app cannot be screen-recorded from here |
| R-161 | S11§37 | Same narrator voice as previous video (Kokoro "af_heart") | DONE (identical voice and speed; reference line 7.95 s in both) |
| R-162 | S11§75 | Script, SRT, chapter index, transcript, thumbnail, quick guide, coverage checklist, report, version/commit/date | PARTIAL — all delivered except the updated quick-reference guide (the Dec 6 guide needs the new features added) |

## Needs Guy
| ID | What | Why |
|---|---|---|
| R-200 | Company details + representative signatures (Team → Company profile and signatures) | only the representative may create his signature |
| R-201 | Approve KB master scope sheets | approval gate is your rule |
| R-202 | Gmail "Send mail as" for each company address + allow Gmail permission | so the From address is the company, not the storage account (R-001) |
| R-204 | Approve the Cloudflare migration (PERFORMANCE_OVERHAUL_2026-12-07.md), create the Cloudflare account and add a payment method | measured: the remaining slowness is Apps Script + Drive; targets cannot be met on them |
| R-448 | OpenAI API key (OPENAI_API_KEY) → AI_ENGINES.md | only Guy may paste keys; unlocks independent transcription |
| R-410 | Gemini API key → SETUP_SERVER_AI.md (5 min, ≈$5–10/month) | only Guy may paste keys; unlocks server transcription + native-video comparison |
| R-409 | 5–10 real job-site videos + the correct scope for each (from an estimator) | acceptance must be on real videos, not synthetic |
| R-203 | Resend "V15" instructions if they existed separately | not found |

## Change log
- 2026-12-10 — S32–S45 consolidated: CLAUDE.md, CHECKPOINT.md, docs/agents/*, committed to the repo. src/ and tests/ not published (public repo, blocked as sensitive); nightly task waits for a private repo.
- 2026-12-10 — S31: tiny/struck-through editor text was my S27 CSS regression (fixed); ADF reference rule; printed-line measuring; finance + salesperson keys with label mapping (v54); pre-send QC. t42 10/10, t39 12/12, t29, t31 (0 problems), t34, t37, t40, t41, t13 pass.
- 2026-12-10 — S30 live measurement: draft 68–91 s, everything done 97–132 s on short videos (S5 224 s → 132 s). Targets not reached: each Claude Opus step takes 15–40 s and three are needed before the draft.
- 2026-12-10 — S30 P0 speed: diagnosis from the live log, v53 + site: contract pre-read, focused closer look, concise understanding, draft before check, stage timings. t41 6/6, t29/t34/t37/t38 pass.
- 2026-12-10 — S28/S29 registered. P0 missing-logo root cause found and fixed live (hidden template layer exposed by joining); integrity check blocks sending if original content is missing; 40 templates audited.
- 2026-12-10 — S27 editor: only the active field shows controls, smart toolbar position, phone dock, Clean View. t39 11/11 on 390/820/1300 px; t29, t31 (0 problems), t32, t34, t13 pass.
- 2026-12-10 — S26 registered and built: multi-engine pipeline (Gemini video agentic + OpenAI gpt-transcribe + Claude + Gemini verification), engine per role, model record per analysis, cost table. Backend v52. Waiting for GEMINI + OPENAI keys and real videos for the A–D benchmark.
- 2026-12-10 — Guy approved: "Paste a lead card" button removed; Cook is the single entry. Cook takes contract, video, photos, text, lead card, email or ID; with no video, a quick lead check runs in parallel with the full Cook: lead / email / ID only → customer details filled, no scope written; a contract → the full Cook with no added time. Mic + screenshot paste moved into Cook. t37 8/8; t13, t29, t31 (0 problems), t32, t34 pass.
- 2026-12-10 — Video loading speed (Guy: "too slow, did not finish"). Measured live, 10-min video on a fast PC: 172 s → 70 s (sound + pictures in parallel, speech on the graphics card ~1.2 s per 30 s of sound, frames read at 16×). 20-min video in the harness 155 s → 75 s. Cause of Guy's failed attempt still unknown — need device + message (R-429).
- 2026-12-09 — v51: writer spells out standard steps (R-428 DONE, S5 4/4, S1 9/9).
- 2026-12-09 — Live benchmark on v50 (whole-video sheets): v2 7/7 scenarios, 45/45 strict checks, 83–224 s. Open writing weakness: vague "per company standard" lines (S5) → next fix (R-428).
- 2026-12-09 — S25 registered. Backend v50 + site: overview sheets (whole video, every ~2.7 s), server transcription (Gemini, waiting for key), send check no longer asks the employee to confirm the AI; decisions saved in history. Found: the live deployment had been on version 48, not 49 — fixed, v50 live and verified (asrStatus). Tests t34 15/15, t35, t36, t33 36/36, t31 0 problems, t29, t28 pass.
- 2026-12-08 — S24 registered. Backend v45–v49: Cook v2 (understand → closer look → write → independent check → fix). Synthetic benchmark (7 scenarios, 1 holdout): v2 7/7 vs v1 5/7 under strict scoring; v2 ~2.5–4× slower (67–151 s). New send gate (t34 11/11). Native-video comparison and real-video acceptance blocked on Guy (R-409, R-410). COOK_V2_EVAL.md.
- 2026-12-08 — S23 SMS delivery built (backend v44): Send via email/text/both, auto text, one link for both channels, history + resend, Twilio server-side. 36/36 tests (t33). Waiting for Guy's Twilio account and A2P registration for real texts.
- 2026-12-08 — Phone end-to-end flow test t32 passes; live 393 px check with real templates: 0 problems; messages moved to the top on phones so they never cover buttons; long e-mail addresses wrap.
- 2026-12-07 — S22 mobile-first redesign registered and built (phone navigation, compact editor, template library, Cook camera, long-text editor, customer signing guide). Automatic layout audit 13 sizes: 0 problems. Desktop regression t29 + mobile t30m pass.
- 2026-12-07 17:35 — S21 registered as top priority. v41–v43: customer page 1 in 1.3–2.6 s (was 4.3 s), send server time 13.4 → 7.0–8.6 s, no quality change (t29 passes). Remaining floor is Drive storage → Cloudflare (R-343).
- 2026-12-07 17:10 — S20 registered as the single top priority. v40: send accepted first, invitations after. Live evidence: remaining slowness is Apps Script + Drive (8–15 s per multi-MB file). Migration plan in PERFORMANCE_OVERHAUL_2026-12-07.md; blocked on Cloudflare account (R-204/R-343).
- 2026-12-07 16:55 — v36–v39: production fixes from the first real transaction (S19). Signature confirmation 31 s → 3.4 s (live), optional AI suggestions, spacing controls. PRODUCTION_FIX_2026-12-07.md.
- 2026-12-07 16:05 — v32–v35 + site: Cook understands job-site videos, photos, recordings and notes (S18). Live tests in COOK_VIDEO_TESTS.md. Regression t21, t23, t25, t27, t28 pass.
- 2026-12-07 14:00 — S18 job-site video / multimodal Cook registered (R-320–R-327). Verified: Claude API takes images + PDFs only (no audio/video) → speech is transcribed in the browser (Whisper), frames sampled in the browser.
- 2026-12-07 11:10 — v31 deployed: instant screens (cached lists, one batch call, shared calls), employee activity tracking + Activity dashboard. Live before/after in PERFORMANCE.md. t3, t21, t23–t27 pass.
- 2026-12-07 10:05 — S16 performance overhaul registered as top priority (R-300–R-305); S17 activity dashboard registered (R-310–R-315).
- 2026-12-06 23:55 — Training video v2 produced (47:49). Bug found while recording and fixed: automatic email called a Notice of Cancellation a "Cancellation Agreement" (commit 9e9894e).
- 2026-12-06 23:30 — Mobile signing and editor smoothness verified (t26). Note: the test harness sometimes fails to open a PDF on the first try (harness-only pdf.js shim timing; watch in final regression).

## Next, in order
1. R-070 lead card without AI when simple · 2. R-090 security/reliability review · 3. R-065 draft Decks/Doors/Termite standards for approval · 4. R-073 Target HIC company name · 5. R-072 signature limits per document type · 6. R-066 Cook speed · 7. R-143/R-144 full test set + all earlier acceptance tests · 8. R-145 report · then P5 video.
- 2026-12-06 23:10 — v30: money test, pre-send check, Undo/Redo, Checkbox, Documents search/filter, no storage-account fallback for Reply-To. All harness tests pass (t3, t21–t25).
- 2026-12-06 22:30 — Full recovery from 12 instruction files + chat; statuses set from code + tests.
