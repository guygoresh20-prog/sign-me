# Video and AI intelligence (S24–S26, S30, S38, S39)

- Pipeline:
  - Browser: frames, overview sheets, audio.
  - Transcription (in this order): OpenAI gpt-transcribe → Gemini ASR → browser Whisper.
  - Gemini 4 Argon direct video analysis (agentic); waits for the key.
  - Claude Opus: understanding, closer look, writing.
  - Independent check: Gemini watching the video, or a Claude fallback.
- Script Properties (Guy pastes them himself): GEMINI_API_KEY, OPENAI_API_KEY; optional GEMINI_ASR_MODEL.
- Rules:
  - Compare engines, never trust one.
  - Agreed vs excluded vs unclear must be explicit.
  - Never treat the lead card text as the agreed scope.
- Speed facts (live v53): read 3 s, understand 33–41 s, closer look 15–22 s, write 21–31 s, check 29–41 s. Opus calls are the limit.
- S38 targets: 90 s video 10–25 s, full flow 20–45 s. Not met. Gemini direct video is the main lever.
- Never lower the reasoning effort or skip video coverage to gain speed.
- When evaluating against a real case:
  1. Build your own reference understanding of the video first: what was said, what was shown, agreed, excluded, unclear.
  2. Then classify each miss by source: transcription, frames, visual understanding, reasoning, KB retrieval, writing, or population.
- Engines to benchmark when keys exist (S38): Gemini 4 Argon/Neon, gpt-transcribe, TwelveLabs Pegasus (needs an account). Measure accuracy, speed and cost per 30 s / 90 s / 5 / 10 / 20 / 30 min. Pick by measured results, not claims.
