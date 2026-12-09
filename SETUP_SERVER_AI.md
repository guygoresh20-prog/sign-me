# Server-side speech recognition — setup (5 minutes, Guy only)

**Why:** today the words in a video are transcribed on the employee's own computer (small Whisper model). It is weak on Hebrew, Spanish, accents and noise, and on many phones it does not run at all. With this key the sound is transcribed on the server by Google's strongest Gemini model: same quality on every phone, speaker labels (salesperson / customer), original language + English translation, negations and numbers kept exactly. The browser model stays only as an automatic fallback.

The key is stored only in the Apps Script **Script properties** — never in the page, never in GitHub.

## Steps
1. Open **https://aistudio.google.com/apikey**, signed in with your Google account.
2. Click **Create API key** → choose (or create) a Google Cloud project → **Create**.
3. On the same page, click **Set up billing** for that project and add a payment method.
   *Required:* on the free tier Google may use the audio to improve its products. Customer recordings must stay on the paid tier.
4. Copy the key.
5. Open the Sign Me Apps Script project → **⚙ Project Settings** (left bar) → scroll to **Script Properties** → **Add script property**
   - Property: `GEMINI_API_KEY`
   - Value: paste the key → **Save script properties**.
6. Nothing else: no redeploy. Tell Claude "the key is in" — it runs the live check (`asrStatus`) and the benchmark.

## Cost (estimate — check the exact figure in Google AI Studio → Usage after the first week)
- Transcription of a 20-minute walk-through: roughly **$0.10–0.30** (audio ≈ 32 tokens per second, strongest model).
- Typical month (60 contracts × 10 minutes): **≈ $5–10**.
- Optional later: native video understanding (Gemini watches video + sound directly) for comparison against our frames + transcript — same key, measured before being switched on.

## Real test videos (needed for acceptance)
Create a Google Drive folder **"Sign Me – test videos"** with 5–10 real job-site videos (roofing, bath, kitchen, paint, windows; at least one in Hebrew or Spanish, one noisy, one long) and, for each, the correct scope written by an estimator (a short text or photo of the final contract). Tell Claude the folder name: it reads it through the Drive connection. Videos are used only for testing and are not put in GitHub.
