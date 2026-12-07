# Sign Me — Performance report (S16) · 2026-12-07

## 1. Measured live, before (v30) — 7 calls each, real server
| Server call | p50 | p95 |
|---|---|---|
| whoami (empty call = Apps Script floor) | 928 ms | 1,263 ms |
| bootstrap (opening the app) | 1,370 ms | 2,688 ms |
| adminList (Documents) | 1,035 ms | 1,833 ms |
| tplList (Templates) | 958 ms | 1,391 ms |
| kbList (Knowledge Base) | 866 ms | 1,648 ms |

Before v31 every screen switch that was not already in memory waited for its call: Documents ≈1 s on first open, Knowledge Base 0.9–1.6 s on **every** open, Team 2–3 s (three calls, two of them in a row).

## 2. Root cause (proof)
v31 reports the server's own time. `adminList`: **243 ms inside the server, 1,077 ms round trip**. About **830 ms of every call is Apps Script's fixed web-app overhead** (Google routing + redirect), whatever the function does. No code change inside Apps Script can remove it.

## 3. Fixed now (v31, deployed and verified live)
- Every screen shows its last list at once and refreshes quietly in the background (Documents, Team, Company profiles, Knowledge Base, Templates, Activity). Kept for the whole window, so a reload is instant too.
- After sign-in, ONE background call (`batch`) loads Documents + Team + Knowledge Base + live activity. Switching screens never waits for the server.
- Identical calls already on their way are shared, not sent twice.
- Any change (send, save, delete…) marks cached lists as out of date, so nothing stale stays on screen.
- Activity tracking costs one small background request per 2 minutes per person (not per tab, not per click) and never blocks the screen.
- Service worker: the page opens from this computer if the network takes more than 1.5 s; pdf.js / pdf-lib are kept locally after first use.

## 4. After (live, v31, 5 rounds each)
| Action | Target | Result |
|---|---|---|
| Switch to Documents | < 200 ms | 2–7 ms |
| Switch to Team | < 200 ms | 1–2 ms |
| Switch to Knowledge Base | < 200 ms | 3–5 ms |
| Switch to Templates | < 200 ms | 1–2 ms |
| Activity dashboard (cached) | < 500 ms | 2–4 ms |
| App reload → usable | < 2 s | 1.0 s (page ready 0.34 s) |
| Typing in a field | < 50 ms | 1 ms (t26) |
| Dragging fields | 60 FPS | 60–61 FPS (t26) |
| Cached template / package open | < 1 s | 0.5 s, 0 server calls |
| First sign-in (nothing cached yet) | < 2 s | 1.1–2.7 s — limited by Apps Script |
| First open of a template never opened on this computer | first page < 1 s | 4–5 s — NOT met (3.4 MB PDF through Apps Script) |
| Cook (AI) | UI responsive | UI stays usable; AI itself 11–26 s |

Harness with a simulated 900 ms server (t27): every screen switch 0–5 ms, 3 rounds.

## 5. Architecture decision
The remaining slow parts (first sign-in, first download of a template PDF, every save/send ≈1 s) are the Apps Script floor. Options:

| | Apps Script (now) | Cloudflare Workers + D1 + R2 | Supabase (Postgres) | Firebase |
|---|---|---|---|---|
| Typical call | ~0.9–1.3 s | ~0.05–0.15 s (edge, no cold start) | ~0.1–0.25 s | fast reads; Functions can cold-start |
| Cost | free | free tier; Workers Paid from $5/mo | Pro from $25/mo | pay as you go |
| PDF download | base64 through script (slow) | direct from R2, no egress fees | direct from storage | direct from storage |
| Email from company address | Gmail of the storage account (R-001 problem) | mail service with company domains — solves R-001 | same | same |
| Migration risk | — | medium | medium | medium/high |

**Recommendation: Cloudflare (Workers + D1 + R2), in phases, nothing irreversible:**
1. **Phase 1 (safe, reversible):** a Worker serves the read paths (lists, template PDFs) from a copy that Apps Script updates on every change. Apps Script and Drive stay the system of record. Expected: lists ~1 s → ~0.1 s; first template open 4–5 s → < 1 s.
2. **Phase 2:** move writes, signing and email (company domain sender — closes R-001/R-202).
3. **Phase 3:** retire Apps Script; Drive kept as the permanent archive. Full data export + verification before any switch.

Needs from Guy before Phase 1: approve the plan and open a Cloudflare account (free). No data is moved or deleted until then.
