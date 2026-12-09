# Cook v2 — video comprehension evaluation (S24) · 2026-12-08

## What changed (backend v45–v49, site)
1. **Understand first, write second.** Model of the project (areas, components) + a ledger of every statement: agreed / proposed / corrected / conditional / recommendation, which statement replaces which, what "this part" / "the other side" refers to (with confidence).
2. **Closer look.** Unclear moments get a second, denser pass of frames before anything is written.
3. **Write** with the strongest reasoning model (Claude Opus 5.5) from the verified understanding + Knowledge Base used as a standard to adapt.
4. **Independent check** of the written scope against the contract, 40 frames and the transcript; proven problems are fixed automatically once; the rest is shown to the employee.
5. **Questions with options** instead of guesses; answers go back into the rewrite.
6. **New send gate:** a contract-vs-site difference or an open check point can no longer be sent without an explicit tick ("I checked these points with the salesperson"). Test t34: 11/11 (desktop + phone).

## Benchmark (synthetic, fictional data)
7 scenarios built from scene images + spoken narration (generated voice), each with a gold standard. S7 is a holdout written after the engine was finished.

| # | Trap | v1 (Sonnet) | v2 (Opus, understand+verify) |
|---|---|---|---|
| S1 | Roof "everything here except this part" (patio) | pass | pass |
| S2 | Windows "actually we are not replacing that anymore" | pass | pass |
| S3 | Flooring "same as over there" | pass | pass |
| S4 | Paint "do this side, leave the other side" | **fail** — removed the right side from the contract silently (no decision step) | pass — raised as a difference to decide |
| S5 | "Our regular roofing job but without the gutters" (KB) | **fail** — left out the underlayment of the standard scope | pass |
| S6 | Bathroom: conditional subfloor, recommended niche | pass | pass |
| S7 (holdout) | Fence: "we are keeping this gate", neighbor's vinyl side | pass (difference raised) | pass (difference raised + 3 precise questions) |
| | **Strict score** | **5 / 7** | **7 / 7** |
| | Time per document | 26–41 s | 67–151 s |
| | Tokens per document | ~6–8k in / 1.4–3k out | ~12–25k in / 6–15k out |

Strict scoring = a contract-vs-site difference must reach the employee's decision step (it is not enough to mention it somewhere), contested lines may stay only while flagged, nothing outside the agreed scope.

## Honest limits
- The videos are **synthetic** (clean voice, clear scenes). Real job sites have noise, cross-talk, accents, shaky camera. This is not acceptance. **Acceptance requires 5–10 real videos with the correct scope written by an estimator (R-409).**
- **Native-video comparison** (Gemini watching video+audio directly vs. our frames+transcript) is not measured: it needs a Gemini API key that Guy pastes himself (R-410).
- v2 is 2.5–4× slower than v1. It runs once per contract while the employee reviews other parts, so the quality gain was chosen over speed; v1 stays available (Cook → engine).
- Policy decision: when the video contradicts the signed contract, the scope keeps the **contract** wording and the difference is forced to a decision before sending. The system never silently follows the video against a signed contract.

## Re-run on live backend v50 + site with whole-video coverage (2026-12-09)
Note: while deploying v50 we found the live deployment had still pointed at version 48, so part of the first run may not have used the final v49 code. v50 is verified live.

| # | v2 on v50 | Time | Opus tokens in / out |
|---|---|---|---|
| S1 | 9/9 | 83 s | 18k / 6k |
| S2 | 5/5 | 88 s | 17k / 7k |
| S3 | 7/7 | 85 s | 14k / 7k |
| S4 | 3/3 | 132 s | 23k / 12k |
| S5 | 4/4 | 224 s | 28k / 16k |
| S6 | 10/10 | 135 s | 34k / 13k |
| S7 (holdout) | 7/7 | 120 s | 30k / 11k |
| **Total** | **7/7 scenarios, 45/45 checks, 0 critical failures** | 83–224 s | |

**Weakness a professional reviewer would still mark (not caught by the automatic checks):** S5 writes "per the company's standard roofing scope" in several lines and "existing new gutters" — repetitive and vague. Next fix: the writer must spell out the actual standard step from the Knowledge Base, never refer to it by name, and list unspecified items (e.g. shingle brand) as questions.

**v51 (same day):** writer rule added: spell out each standard step, never "per the company's standard scope", no contradictory wording. S5 re-run: 4/4, the vague references are gone (lines now say e.g. "install drip edge at the eaves, slipped behind the existing gutters, which remain in place"). S1 re-run 9/9.
