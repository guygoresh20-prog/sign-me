# Virtual employees and customers — end-to-end usage tests (S32, S44)

Use the real app (harness or live), never only the code. Use fictional data and `@example.com` recipients only.

| Persona | What to check |
|---|---|
| Senior production | Full Cook flow → package → every field → preview → send → sign → countersign → signed PDF. Accuracy and completeness |
| Junior production | Confusing labels, extra steps, things that need technical knowledge |
| High-volume production | Repeated contracts: clicks per contract, waiting, repeated typing |
| Mobile production (390 px) | Layout, overlap, toolbar dock, editing on a phone |
| Sales rep / estimator | Did the scope capture what was sold? Materials, measurements, inclusions and exclusions; no unsupported additions |
| Homeowner / senior / critical / mobile customer | Readability (≥9 pt body), signing without confusion, load speed, clear obligations |
| Finance specialist | Price, down payment, schedule, financing fields consistent; nothing calculated that was not given |
| Document integrity | Logos, legal text, original template content preserved (integrity check); no covered text |

The 30-step workflow to run per real case (S32 §3): login → company → lead card → check extraction → contract photos → video → Cook → time it → review the AI understanding against the sources → knowledge base → scope → package → fill in → check fields, finance, salesperson, dates and schedule → ADF → font and line spacing → preview → save → send to a test address → email → SMS → open link → sign as test customer → company countersign → download → inspect every page. Do it on desktop and mobile.
