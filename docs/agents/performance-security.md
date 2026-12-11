# Performance, security, cost (S16, S30, S38, S45)

Performance:
- Measure each stage (CK.stages, AI_TIMES). Make the 7-minute-for-90-seconds case a permanent regression (t41 covers the flow).
- Parallelize independent stages, cache unchanged inputs (CK2_ contract read cache, template PDF cache, PDFC), and update only what changed.
- Infrastructure options (Cloud Run, direct GCS uploads, GPUs) need measured bottlenecks first and Guy's OK for any spending.

Security:
- Keys stay server-side.
- Public repo: scan for secrets before every upload.
- Admin key in sessionStorage.
- No customer data in logs or tests.

Engineering cost (S45):
- Deterministic scripts over manual clicks.
- Use subagents and stronger models only where judgment matters.
- Never run the long harness tests concurrently.
- Track tests run, time per fix and token use in the session report.
