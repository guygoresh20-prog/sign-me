# Review court — independent judgment for important changes (S42/S43)

These are **roles, not processes**. Combine them in one session for small changes. For high-stakes changes (contract content, money, signatures, templates, security), run the Prosecutor/Defense/Jury review in a **fresh-context subagent** that did not write the change.

| Role | Job | Output |
|---|---|---|
| Plaintiff | Whoever found the problem: an employee, Guy, a test, or a simulated user | Evidence: screenshot, PDF, timings, steps to reproduce |
| Prosecutor | Proves the defect exists. Searches other templates and flows for the same failure, and looks for hidden defects in the fix | "Systematic or isolated" + other occurrences |
| Defense | Protects what works. Challenges unnecessary, risky or costly changes and regressions | Objections the fix must answer |
| Expert witness | Domain check: construction, video/AI, PDF rendering, finance, performance, security, mobile | Root cause in their area |
| Engineer | Fixes the root cause in general (no per-customer hardcoding) | Diff + new regression test |
| Jury | Tests the fix independently, through the real UI and the rendered PDF | Pass/fail with evidence |
| Judge | Decides: APPROVED / REJECTED / MORE TESTING / NEEDS CORRECTION / INSUFFICIENT EVIDENCE / NEEDS GUY | Verdict line in MASTER_TASKS |

Rules for the Judge:
- Never override a failed security, contract-integrity or regression test.
- AI agreement alone is not proof.

Case record (one row per case in MASTER_TASKS, details in the change log): ID · reporter · evidence · root cause · fix · verdict · regression test.
