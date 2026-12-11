# Sign Me — AI engines (S26) · 2026-12-10

## How a video is understood now
```
Employee adds the video (phone or computer)
  ├─ ORIGINAL video → Google (direct from the browser; if the browser blocks it, 8 MB pieces through our server)
  │     └─ GEMINI (video role) watches + listens to the WHOLE video, agentic mode (revisits unclear moments)
  ├─ Sound → OPENAI gpt-transcribe, independent transcript (30-s pieces cut at pauses; each keeps its real time)
  └─ Page: overview sheets of the whole video (a picture every ~2.7 s) + key/pointing pictures
        ↓ (all in parallel)
CLAUDE — compares the engines (missing words, different numbers, negations, locations; never trusts one),
         builds the project model, applies the Knowledge Base + the signed contract, asks precise questions
        ↓
CLAUDE — writes the Scope of Work
        ↓
GEMINI — independent check against the ORIGINAL video (a different engine than the writer)
        ↓ (if Gemini is unavailable, Claude's own independent check runs — never a silent pass)
CLAUDE — fixes proven problems once
        ↓
Employee review → send. Document history records which models were used.
```

## Roles (change in Apps Script → Project Settings → Script properties, no code change)
| Role | Property | Default |
|---|---|---|
| Video understanding | `GEMINI_VIDEO_MODEL` | `gemini-4-argon` if the key can use it, else the strongest Gemini listed |
| Video mode | `GEMINI_VIDEO_MODE` | `agentic` (or `static`, `hybrid` = both, for the benchmark) |
| Fast multimodal | `GEMINI_FAST_MODEL` | `gemini-4-neon` |
| Independent check | `GEMINI_VERIFY_MODEL` | same as video model (`VERIFY_ENGINE=claude` forces Claude) |
| Transcription | `OPENAI_ASR_MODEL` | `gpt-transcribe` — OpenAI marks `gpt-4o-transcribe` deprecated, shutting down 2027-02-26 |
| Understanding + writing + corrections | `AI_REASON_MODEL` | Claude Opus 5.5 |
Every analysis records the models it used (shown in the document history as "Prepared with AI").
The phone only uploads, shows progress and lets the employee review — the heavy work runs at Google, OpenAI and Anthropic.

## Estimated cost per video (NOT measured yet — measured once the keys are in)
Assumptions: Gemini video ≈100 tokens/s (static, Google's figure; agentic usually fewer), analysis + verification both watch the video; Argon $2/$10 per 1M tokens introductory ($4/$20 after); gpt-transcribe ≈$0.0045/min; Claude Opus 5.5 $4/$20 per 1M.

| Video | Gemini (watch + check) | OpenAI | Claude | **Total (intro / standard Gemini price)** |
|---|---|---|---|---|
| 1 min | $0.17 | $0.005 | $0.54 | **$0.71 / $0.88** |
| 5 min | $0.27 | $0.02 | $0.61 | **$0.90 / $1.17** |
| 10 min | $0.39 | $0.05 | $0.70 | **$1.13 / $1.52** |
| 20 min | $0.63 | $0.09 | $0.89 | **$1.60 / $2.23** |
| 30 min* | $0.87 | $0.14 | $0.93 | **$1.93 / $2.80** |
*The app limit is 20 min per video today (videos are never cut; split longer ones).

Monthly planning (average 10-min video): **100 → ~$115–150 · 500 → ~$570–760 · 1,000 → ~$1,130–1,520.** Storage: videos at Google are deleted when the employee removes them; evidence pictures stay in the company Drive for the retention period (30 days default).

## What Guy needs to set up (keys are pasted only by Guy, only into Script properties)
**Google (Gemini) — 5 min:** aistudio.google.com/apikey → Create API key → Set up billing (required: paid tier keeps customer videos out of product improvement) → Script property `GEMINI_API_KEY`.
Check in AI Studio that Gemini 4 Argon is available to the account; if not, Sign Me automatically uses the strongest model the key can see and records it.
**OpenAI — 5 min:** platform.openai.com → Settings → Billing: add a payment method → platform.openai.com/api-keys → Create new secret key → Script property `OPENAI_API_KEY`. In Settings → Data controls, confirm API data is not shared for training.
Then tell Claude: it runs the live checks (`aiEngines`) and the benchmark.

## Benchmark A–D (runs when keys + real videos are available)
A current (Claude + pictures + page transcript) · B Gemini 4 Argon direct video · C Gemini 4 Neon direct video · D full multi-engine pipeline.
Same real videos for all (5–10 + 2 never seen during development), estimator reference for each; measured: omissions, wrong interpretations, unsupported additions, exclusions kept, locations, writing, time per stage, cost.

## Tested (harness, provider APIs simulated)
t38 11/11 (relay upload, agentic Argon, gpt-transcribe, Claude gets both engines, Gemini check, Claude fallback, Google copy deleted) · t38b direct upload · t36, t37 8/8, t34 15/15, t33 36/36, t31 0 problems, t29.
