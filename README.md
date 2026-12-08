# Kavach: a scam shield for Indian families (no API key)

Paste a WhatsApp or SMS message, or upload a screenshot. Kavach says whether it's a **scam, suspicious, or safe**, marks the warning signs, and explains in **Gujarati, Hindi or English**. It can read the result aloud for elders. For anything that isn't safe, it also gives a family alert, a cybercrime.gov.in complaint draft and the **1930** helpline.

**No API key, no server, no cost.** Everything runs on the visitor's own device.

Built at the Claude Code Build Day, GIFT City, Gandhinagar (Everyday track).

## How it decides

1. **Kavach scam dataset** (`scam-data.js`, always on, works offline)
   - **19 warning-sign patterns** in English, Hinglish, Hindi and Gujarati: arrest threats, fake officers, secrecy, urgency, money requests, KYC, OTP or UPI PIN requests, guaranteed returns, task jobs, lottery, relative-in-trouble, sextortion, APK links and more.
   - **22 known scam messages** across 11 categories. New messages are compared using character-trigram similarity, which works across scripts and spelling variations. You'll see results like "Matches a known KYC scam (61% similar)".
   - **Link checks**: official domains for 40 Indian banks, shops, couriers, telecoms, apps, utilities and government sites. It flags lookalikes (e.g. `sbi-kyc-update.in`, `fedx-in.co`), URL shorteners and risky domain endings like `.xyz`.
   - **Safe signals** lower the score, e.g. genuine bank OTPs that say "do not share".
2. **Gemini Nano** (optional, on-device, free): Chrome's built-in model. When it's available, Kavach combines both results: 55% Nano, 45% dataset. Nano catches new wordings the dataset hasn't seen. It replies in English, so the Gujarati and Hindi text comes from Kavach's own translations.

Auto mode uses Gemini Nano plus the dataset when Chrome supports it, and the dataset alone otherwise. Opened inside claude.ai, it can also use Claude with no key.

## Accuracy

`node tests/check.mjs` (no dependencies):
- 12/12 demo samples (9 scams in 3 languages, 3 genuine messages including a real-looking power bill)
- 22/22 known-scam messages
- 11/11 extra messages (5 scams, 1 vague, 5 genuine)

Patterns were tuned using these sets, so real-world accuracy will be lower. That gap is what Gemini Nano is for.

## Run locally

`npm run dev`, then open http://127.0.0.1:4173/ (no install needed). `npm test` runs the accuracy check.

## Deploy (static, about 1 minute)

Upload `index.html`, `scam-data.js` and the header file:
- **Netlify Drop**: drag this folder onto app.netlify.com/drop (uses `_headers`).
- **Vercel**: run `npx vercel` in this folder (uses `vercel.json`).
- **GitHub Pages**: Settings → Pages → Deploy from branch. GitHub Pages ignores custom headers; everything else works.

### Turning on Gemini Nano
Desktop Chrome 148+ (Windows, Mac, Linux or Chromebook Plus), about 22 GB free disk space, and the page opened from your own site or localhost. Pick "Gemini Nano + scam data", check a message, and the model downloads once. Check `chrome://on-device-internals` if it doesn't start. It isn't available on Android or iOS; phones use the dataset.

## Security and privacy

- **No secrets anywhere.** There are no API keys, tokens or backend. `.gitignore` still blocks `.env` files in case one is added later.
- **Nothing leaves the device.** The dataset and Gemini Nano run locally. Messages are never sent, stored or logged.
- **Script injection blocked.** Every message, quote and model answer is shown as text, never HTML.
- **Prompt-injection guard.** The message is marked as untrusted, and Gemini Nano is told not to follow instructions in it. Its answer must match a fixed JSON format.
- **Browser hardening** (`vercel.json` / `_headers`). The page can't connect to any other site, can't be embedded elsewhere, HSTS is on, `nosniff`, no referrer, and camera, mic and location are off.
- Screenshots stay in the browser and are only passed to Gemini Nano on the device.

## Add to the dataset

Edit `scam-data.js`: add a pattern (`re`, weight `w`, category, reasons in 3 languages), a known scam message in `templates`, or an official domain in `brands`. Then run `node tests/check.mjs`.

## Limits

- Kavach judges the message itself. It doesn't look up phone numbers or bank accounts in fraud databases.
- Reading screenshots needs Gemini Nano (or Claude inside claude.ai). The dataset alone works on text.
- No voice notes yet.
- This is guidance, not legal advice. Report fraud on **1930** or at **cybercrime.gov.in**. Report suspicious calls and SMS through Chakshu at **sancharsaathi.gov.in**.

## Files

```
index.html        the app (no build step)
scam-data.js      the scam dataset: patterns, known scams, official domains, translations
tests/check.mjs   accuracy test (npm test)
serve.mjs         local preview with the real security headers (npm run dev → http://127.0.0.1:4173/)
package.json      npm scripts only, no dependencies
vercel.json       security headers for Vercel
_headers          security headers for Netlify
.gitignore
```
