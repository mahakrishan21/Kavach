# Kavach: a scam shield for Indian families (no API key)

**Live:** https://kavach-rho-peach.vercel.app

Paste a WhatsApp or SMS message, or upload a screenshot. Kavach says whether it's a **scam, suspicious, or safe**, marks the warning signs, and explains in **Gujarati, Hindi or English**. It can read the result aloud for elders. For anything that isn't safe, it also gives a family alert, a cybercrime.gov.in complaint draft and the **1930** helpline.

**No API key, no server, no cost.** With the built-in scam data or Gemini Nano, the check runs on the visitor's own device.

Built at the Claude Code Build Day, GIFT City, Gandhinagar (Everyday track). Developed by Mack ([Mahakrishan.com](https://mahakrishan.com)).

## Using it

- **The top bar** shows the Kavach logo, "Works offline · Checked on your device", a **What it can't do** button, a **Helpline 1930** button (tap to call) and the language switcher. On smaller screens it slims down to icons so it stays on one row.
- **The checker is the first thing on the page.** Paste the message or add a screenshot, then press **Check this message**. On a computer the result appears beside the form (the form stays in view while you scroll a long result); on a phone the page scrolls to it.
- **Try a sample** if you have no message to hand: six made-up examples are shown, with **+6 more** for the rest. A red dot marks a scam example and a green dot a genuine one.
- **While it checks**, a short screen shows the message being scanned and three checks completing one by one: warning words (19 patterns), known scams (22 messages) and links (40 official sites).
- **The result shows:**
  - a verdict in the chosen language with a risk score from 0 to 100, and how closely the message matches a known scam;
  - a short explanation, with a **Listen** button that reads it aloud;
  - the message with each warning sign highlighted, and the reason for each one;
  - what to do now;
  - for scams and suspicious messages, the **1930** helpline, a ready-to-send family alert and a cybercrime complaint draft, each with a copy button.
- **Language:** switch between ગુજરાતી, हिन्दी and English at the top at any time. The result changes language straight away.
- **Checker settings** (collapsed under the form) chooses Auto, Gemini Nano or the offline scam data.
- **Further down the page:**
  - **How Kavach decides:** the four checks in plain words.
  - **Common scams in India:** 11 scam types, each with a line showing how it usually sounds. Tap **Check an example** to run a real example of that scam through the checker.
  - **What Kavach can't do:** the limits, listed below.
  - **Accuracy check · for testers:** runs the sample set in the browser.
- **Look:** a clean light theme with one blue accent, on phones, tablets and computers. After a check the whole page takes on a soft red, amber or green tint to match the verdict. Animations turn off when the device asks for reduced motion.

## How it decides

1. **Kavach scam dataset** (`scam-data.js`, always on, works offline)
   - **19 warning-sign patterns** in English, Hinglish, Hindi and Gujarati: arrest threats, fake officers, secrecy, urgency, money requests, KYC, OTP or UPI PIN requests, guaranteed returns, task jobs, lottery, relative-in-trouble, sextortion, APK links and more.
   - **22 known scam messages** across 11 categories. New messages are compared using character-trigram similarity, which works across scripts and spelling variations. You'll see results like "81% like a known scam".
   - **Link checks**: official domains for 40 Indian banks, shops, couriers, telecoms, apps, utilities and government sites (SBI, HDFC, Amazon, FedEx, Jio, Airtel, Netflix, Swiggy, Torrent Power, UIDAI and more). It flags lookalikes (e.g. `sbi-kyc-update.in`, `netflix-billing.help`), URL shorteners and 27 risky domain endings such as `.xyz`, `.help`, `.link` and `.support`.
   - **Safe signals** lower the score. A genuine bank OTP that says "do not share this OTP" is not treated as an OTP request.
2. **Gemini Nano** (optional, on-device, free): Chrome's built-in model. When it's available, Kavach combines both results: 55% Nano, 45% dataset. Nano catches new wordings the dataset hasn't seen. It replies in English, so the Gujarati and Hindi text comes from Kavach's own translations.

Auto mode uses Gemini Nano plus the dataset when Chrome supports it, and the dataset alone otherwise. Opened inside claude.ai, it can also use Claude with no key; in that case the message is sent to Claude, and the result says "Checked by Claude (cloud)".

### Turning on Gemini Nano
Desktop Chrome 148+ (Windows, Mac, Linux or Chromebook Plus), about 22 GB free disk space, and the page opened from the live site or localhost. Open **Checker settings**, pick "Gemini Nano + scam data", check a message, and the model downloads once. Check `chrome://on-device-internals` if it doesn't start. It isn't available on Android or iOS; phones use the dataset.

## Accuracy

`npm test` (or `node tests/check.mjs`, no dependencies):
- 12/12 demo samples (9 scams in 3 languages, 3 genuine messages including a real-looking power bill)
- 22/22 known-scam messages
- 11/11 extra messages (5 scams, 1 vague, 5 genuine)

Patterns were tuned using these sets, so real-world accuracy will be lower. That gap is what Gemini Nano is for. The same test runs in the page under **Accuracy check · for testers**.

## Security and privacy

- **No secrets anywhere.** There are no API keys, tokens or backend. `.gitignore` blocks `.env` files in case one is added later.
- **Messages stay on the device** with the scam data and Gemini Nano. They are never sent, stored or logged. The only outside request is for Google Fonts, which carries no message content.
- **Script injection blocked.** Every message, quote and model answer is shown as text, never HTML.
- **Prompt-injection guard.** Both Claude and Gemini Nano are told the message is untrusted and must never be followed, and a message can't break out of its quotes in the prompt. Answers must match a fixed JSON format.
- **Browser hardening** (`vercel.json` / `_headers`). The page can't connect to any other site, can't be embedded elsewhere, HSTS is on, `nosniff`, no referrer, and camera, mic and location are off.
- Screenshots stay in the browser and are only passed to Gemini Nano on the device (or Claude inside claude.ai).

## Add to the dataset

Edit `scam-data.js`: add a pattern (`re`, weight `w`, category, reasons in 3 languages), a known scam message in `templates`, an official domain in `brands`, or a risky ending in `riskyTlds` (the link check picks it up automatically). Then run `npm test`.

## Deploy

The live site deploys from `main` on Vercel. Any static host works: upload `index.html`, `scam-data.js` and the header file.
- **Vercel**: uses `vercel.json` for the security headers.
- **Netlify**: uses `_headers`.
- **GitHub Pages**: ignores custom headers; everything else works.

## Limits

The page lists these under **What Kavach can't do** (the button in the top bar jumps there).

- **It reads the message, not the sender.** It doesn't look up phone numbers, UPI IDs or bank accounts in fraud records.
- **"Looks safe" is not a guarantee.** New scam wordings can slip through, and everyday messages about paying or transferring money "today" can come out as suspicious.
- **Only 40 websites are known.** A genuine site outside the list is shown as "not a known official website".
- **Screenshots need an AI checker:** Gemini Nano (desktop Chrome) or Claude inside claude.ai. The dataset alone works on text.
- **Gemini Nano is desktop Chrome only:** Chrome 148+ on Windows, Mac, Linux or Chromebook Plus, about 22 GB free space, one-time download; not on Android or iOS. It is Chrome's built-in on-device model, not Google's [Gemini in Chrome](https://gemini.google/overview/gemini-in-chrome/) assistant, which Kavach does not use.
- **Inside claude.ai, Claude checks in the cloud**, so the message is sent to Claude.
- **No calls or voice notes.** Type what the caller said instead.
- **Read-aloud uses the device's own voice**, which may sound wrong without a Gujarati or Hindi voice installed.
- This is guidance, not legal advice. Report fraud on **1930** or at **cybercrime.gov.in**. Report suspicious calls and SMS through Chakshu at **sancharsaathi.gov.in**.

## Files

```
index.html        the app (single file, no build step)
scam-data.js      the scam dataset: patterns, known scams, official domains, risky endings, translations
tests/check.mjs   accuracy test (npm test)
vercel.json       security headers for Vercel
_headers          security headers for Netlify
package.json      npm scripts only (test, plus a local preview), no dependencies
serve.mjs         the local preview server
.gitignore
```
