# CHECKPOINT — resume here (updated 2026-12-10 19:10 PT)

## State
- Backend: Apps Script deployment **v54** (S31: finance + salesperson fields in contract reading, cache key CK2_).
- Frontend: GitHub Pages commit "S31: page-unit field text…" (2026-12-10).
- **Sources and tests are NOT in this repo.** Publishing them to this PUBLIC repo was blocked on 2026-12-10 as a sensitive-information risk, and that is correct. Until Guy provides a PRIVATE repo, the copies are:
  (1) the cloud workspace of the 2026-12-10 session (`/home/claude/gosign` = sources, `/home/claude/h2` = 43 test suites; kept up to about 30 days and visible only to that session);
  (2) the live Apps Script project (Code.gs + its HTML files);
  (3) the built `index.html` / `sign.html` here, which contain Admin.html + Common.html / Sign.html inline.
- A new session can rebuild the frontend sources from the built `index.html` (the inline `<script>`/`<style>` blocks) and Code.gs from the Apps Script editor. The test harness would have to be rewritten. => Needs Guy: a private GitHub repo (for example `sign-me-src`), with Claude given push access through the GitHub connector.

## Rebuild a working copy (new session — once src/ and tests/ are in a private repo)
```
git clone https://github.com/guygoresh20-prog/sign-me /tmp/sm
mkdir -p /home/claude/gosign /home/claude/site /home/claude/h2
cp -r /tmp/sm/src/* /home/claude/gosign/      # build_site.py expects /home/claude/gosign and writes /home/claude/site
cp /tmp/sm/*.png /tmp/sm/*.jpg /tmp/sm/manifest.webmanifest /tmp/sm/robots.txt /home/claude/site/ 2>/dev/null
cp -r /tmp/sm/tests/* /home/claude/h2/ && cp /tmp/sm/*.png /tmp/sm/*.jpg /home/claude/h2/
ln -s /opt/npm-tools/node_modules/pdfjs-dist/legacy/build /home/claude/h2/pdfjs   # or wherever pdfjs-dist is installed
cd /home/claude/gosign && python3 build_site.py && cd /home/claude/h2 && python3 build.py
(cd /home/claude/h2 && setsid nohup python3 -m http.server 8765 >/dev/null 2>&1 &)
python3 t42.py      # S31 package regression; see tests/README.md for the full list
```
Chrome is at `/usr/bin/google-chrome`; Playwright for Python must be installed.

## Deploy
- **Frontend:**
  1. Run `build_site.py`.
  2. Upload `/home/claude/site/index.html` (and `sign.html` if it changed) through the GitHub web upload page (`https://github.com/guygoresh20-prog/sign-me/upload/main`): use the "Choose your files" input, set `#commit-summary-input`, then click Commit.
  3. Verify by cloning the repo and comparing the files with `cmp`. The `gh`/git push token is not valid.
  4. Do NOT upload `site/sw.js`. The repo's sw.js (signme-v31) is newer.
- **Backend:**
  1. Apps Script editor: script.google.com, signed in as Guy's second Google account (u/1), project "Sign Me".
  2. Inject a file input, upload Code.gs, then run `monaco.editor.getModels().find(m=>/function adminCreate/.test(m.getValue())).setValue(text)`.
  3. Click "Save project to Drive" through dispatched mouse events.
  4. Deploy → Manage deployments → Edit → Version menu "New version" → description → Deploy. Read back "Version N".
  5. All of this works through DOM JavaScript, even in a background tab.
- Web app API: `https://script.google.com/macros/s/AKfycbwQKsfRUqiIpowi5rUJz_9xnnr7vlaP10idLDWMLqV1qqf-iBNzuwSslwOzoNSVNADt/exec` (POST `{fn,args}`, response `{ok,data}`).
- Before every deploy: build, run the relevant tests (t42, t39 at 390/820/1300, t29, t31, t34, t37, t40, t41, t13, t33), update MASTER_TASKS, back up the previous Code.gs.

## Tabs / browser
- Claude in Chrome tab IDs change every session. Call `tabs_context_mcp` first.
- The live Sign Me owner session is in sessionStorage `signme_k` on Guy's Chrome.

## Open items, in priority order (details in MASTER_TASKS.md)
1. **S32 real-world test case:** Guy's message says a lead card, handwritten agreement, screenshots and job-site video for a patio-room remodel are attached. In the 2026-12-10 message only text files arrived. Ask for, or locate, the materials, then run the full live workflow with sanitized data.
2. **S34 automatic package builder:** recognize uploaded document types, add Finance, Senior or credit-card documents from confirmed facts, make the ADF automatic, and offer per-company configurable rules. Partially exists: `ckChoices` recommends documents for owner 65+ and financed deals. The full recognize-and-retrieve flow is NOT STARTED.
3. **S36/S37 visual self-inspection with auto-correction:** an integrity check (lost ink against the original) and a pre-send check exist. A field-level rendered check with safe auto-fix (baseline, size, overflow) is NOT STARTED.
4. **S30 speed:**
   - Targets are not met; each Opus call takes 15–40 s.
   - The real fix needs `GEMINI_API_KEY` and `OPENAI_API_KEY`, which Guy pastes into Script Properties himself.
   - Waiting on Guy's decision whether to switch off the closer-look step.
5. **S28 production issues:**
   - SMS: needs Twilio and A2P registration by Guy.
   - Company countersignature after the customer: waiting to hear which company mode was used.
   - Read-only locked text (R-467): not started.
   - Mercedes' screenshots never arrived.
6. **S29:** whether to re-execute GS-261210-6F69F is Guy's decision.
7. **R-487:** one transaction record with protection for manually corrected values.
8. **Cognitive core S39 (golden dataset, evals, KB retrieval):** NOT STARTED. Needs verified real examples from Guy. Evaluate DSPy, Langfuse and Promptfoo only where they pay off; no new dependencies without measured benefit.
9. **Employee Quick Reference doc** (claude.ai artifact b7f0b71f…) is out of date: the "Paste a lead card" button was removed, and drafts now exist. Update it when Guy wants.

## Scheduled tasks
- None configured yet. The nightly regression run needs `tests/` in a repo the scheduled session can clone (see above).
