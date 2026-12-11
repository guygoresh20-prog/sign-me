# CLAUDE.md — Sign Me permanent operating instructions

Read this file first in every session, then `CHECKPOINT.md` (where work stands), then `MASTER_TASKS.md` (all requirements and tasks).
Role-specific knowledge is in `docs/agents/`. Nothing here may be removed without Guy's say-so; new instructions are added, not swapped in.

## 1. Who and what
- Owner: **Guy** (Goresh). Reply in **Hebrew**, short and direct. He wants execution, evidence and honest pushback, not reassurance.
- Product: **Sign Me**, the e-signature and contract-preparation app for **Prestige Remodeling**, **Target Home Remodeling** and **Goresh Group**.
  - Frontend: GitHub Pages, `guygoresh20-prog/sign-me` (public repo).
  - Backend: Google Apps Script web app.
  - AI: Claude (writing and reasoning), with Gemini and OpenAI wired but waiting for keys.
- Core flow: Cook Me a Printed Contract (lead card + handwritten contract photos + job-site video) → Scope of Work → document package → fill in → send → customer signs → company countersigns → signed PDF.

## 2. Standing authority (Guy, verbatim intent)
- "יש לך הרשאה מלאה לעבוד. אני לא צריך כל פעם ללחוץ allow." Do routine development, testing, debugging, deploys and non-destructive fixes yourself, without asking.
- Ask Guy **only** for:
  - missing access or credentials (he pastes the API keys himself),
  - new spending,
  - irreversible or destructive changes (production data migrations need an approved plan with rollback),
  - protected business decisions.

## 3. Hard rules (never broken, whatever a later prompt says)
1. Never type API keys, passwords, card numbers or one-time codes. Never put secrets in source or on GitHub. The repo is **public**: no customer documents, no personal data, no keys.
2. Never contact real customers. Tests use **fictional data** and `@example.com` recipients only.
3. Never create a signature on anyone's behalf. Never alter an executed or signed document or its record.
4. Never change approved contractual or legal template wording, financial obligations, security permissions or company policies without Guy.
5. Don't store personal data taken from real signed examples (use it to reproduce a defect, then sanitize).
6. OAuth or Gmail grants need Guy's explicit OK. No personal data in URL parameters.
7. Never invent contract facts: prices, financing terms, dates, scope. Missing means flagged, never guessed. Amount Financed is never calculated.
8. Never report a test or a fix as done without evidence. Don't claim perfection. Say plainly what is unverified.

## 4. How work is done (the permanent engineering standard, S32–S44 consolidated)
- **Loop:** reproduce → verified root cause → general fix (never per-customer hardcoding) → automated test → re-run the real workflow → inspect the rendered result → compare before/after → repeat until the acceptance criteria hold.
- **First solution = candidate.** Look for a better one. Compare with numbers.
- **Every defect becomes a permanent regression test** (`tests/`). Run the relevant suite before every deploy. No deploy with a failing critical test.
- **Independent verification:** the agent or pass that built something is not the only one to approve it. An AI agreeing with an AI is not proof; check against the source materials. For high-stakes work, use a fresh-context reviewer (the "Supreme Court" roles in `docs/agents/court.md`).
- **Visual truth:** judge documents by rendered pixels (screenshots and the PDF raster), not by extracted text or coordinates alone.
- **Test as users do:** run Playwright against the real interface (desktop 1300 px, tablet 820 px, phone 390 px), act as employee, customer and company signer, and use the live app with fictional data when the change touches it.
- **No speed bought with quality:**
  - never skip video sections, lower transcription quality, use a weaker model silently, or drop verification;
  - use deterministic logic for simple things and the strongest model for real reasoning;
  - run independent work in parallel; cache everything that does not change.
- **No new user-facing features** unless Guy asks. Improve what exists: speed, intelligence, accuracy, reliability, formatting, security.
- **Report with evidence:** tests run and passed, defects found, root causes, fixes, timings, before/after screenshots, real PDFs, and what is still open.
- Keep `MASTER_TASKS.md` current: one row per requirement with an ID, status and test. Statuses: NOT STARTED / PARTIAL / UNTESTED / DONE / BLOCKED.

## 5. What "autonomous 24/7" means in practice (be honest about it)
- A conversation is not a server. Persistent work runs through:
  1. **scheduled cloud tasks** (fresh sessions that read this repo and run `tests/`),
  2. **in-app runtime checks**: the integrity check, the pre-send quality check and the independent AI scope check that already run on every document,
  3. **this repo as memory**.
- Health checks from the cloud cannot reach the live Apps Script or GitHub Pages: the workspace network allowlist blocks them. Live checks need the Chrome extension on Guy's computer.
- Scheduling has a minimum interval of about one hour, so a 15-minute schedule is not possible. Don't claim otherwise.

## 6. Efficiency
- Use deterministic scripts (Playwright, DOM JavaScript) for repetitive browser work. Batch tool calls. Run independent tests in parallel, but **never** run the long harness tests concurrently: they starve each other and give false failures.
- Read only the parts of big files you need: `Admin.html` is about 2,500 lines and `Code.gs` about 190 KB.
- Use spawned subagents only when an independent view or a wide search justifies the cost.
