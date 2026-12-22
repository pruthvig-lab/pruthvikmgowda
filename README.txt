PRUTHVIKGANA.COM — ULTIMATE EDITION 2.5

A responsive, mobile-first creator portfolio with 22 pages, including Creator Universe.

New in 2.5:
- Creator Universe hub linking the main project and workspace modules.
- Persistent local display preferences: reduced motion, ambient glow and focus mode.
- Global quick dock, scroll progress indicator and creator attribution on every page.
- P.A. local notes panel. Notes are saved only in this browser/device using local storage.
- Keyboard shortcut Ctrl/Cmd + K for quick navigation.
- Improved atmospheric styling and responsive layouts.

Important limitations:
- P.A. is still a local scripted assistant, NOT a generative AI model.
- P.A. notes are local to this browser and do not sync across devices.
- Terminal is a portfolio-only command sandbox; it does not run device commands or arbitrary code.
- No API key, private file or external AI account is required.

Deploy from Android:
1. Extract this ZIP using a file manager.
2. Upload/replace the website files in your GitHub repository.
3. Keep index.html at the root and preserve the css/ and js/ folders.
4. Vercel should redeploy after the GitHub push. Use the Other preset; no build command is required.

Privacy:
- Saved P.A. notes and display preferences stay in this browser's local storage.
- Vault access remains controlled by Google Drive permissions.
- Do not put passwords, API keys or private files in the public repository.

2.5 CREATOR STORY UPDATE
- Added creator portrait and two supplied SKYLINE ROLEPLAY gameplay screenshots.
- Reworked About around player experience, community trust, learning and creating value.
- Screenshots represent current development progress, not a finished-game claim.

P.A. REAL AI BACKEND (OPTIONAL SETUP)
====================================

The website now supports a real AI backend. The frontend is still offline until
you deploy the Worker and configure its endpoint. The Worker source is in:
  pa-backend/worker.js
  pa-backend/wrangler.json

IMPORTANT FOR ACCOUNT SAFETY
- Because the site owner is under 18, ask a parent/guardian to create/manage
  the Cloudflare account and supervise deployment and billing settings.
- Do not share account passwords or API tokens with anyone.
- Never put secrets or provider tokens in js/pa-config.js, app.js, GitHub,
  or any public website file.
- This starter uses Cloudflare Workers AI's built-in AI binding; no model
  provider API key is placed in the website.

DEPLOYMENT (parent/guardian-supervised)
1. Sign in to Cloudflare Dashboard.
2. Open Workers & Pages and create a Worker named "pruthvik-pa".
3. Open the Worker editor and replace its code with pa-backend/worker.js.
4. In the Worker settings, add a Workers AI binding:
     Variable name: AI
     Binding type: Workers AI
5. Add an environment variable:
     ALLOWED_ORIGIN = https://pruthvikmgowda.vercel.app
   If the site later uses a different custom domain, change this value to the
   exact website origin (scheme + hostname, no trailing slash).
6. Save and deploy. Copy the Worker URL.
7. Open js/pa-config.js and set endpoint to:
     https://YOUR-WORKER-URL.workers.dev
   Keep the URL as the Worker root; this code posts to the root endpoint.
8. Upload the updated website files to the GitHub repository and let Vercel
   redeploy. Test P.A. with:
     - Who created you?
     - Who owns you?
     - Who do you work for?
     - Explain photosynthesis in simple words.

If you deploy through the dashboard, you can paste worker.js into the editor.
The wrangler.json file is provided for CLI-based deployments and documents the
AI binding; it is not needed when you configure the binding in the dashboard.

FREE USAGE / LIMITS
Cloudflare Workers AI currently documents 10,000 Neurons per day in its free
allocation. This is not a fixed number of messages; usage depends on the model
and input/output length. Requests can stop when the free daily allocation or
other account limits are reached. Check current pricing before deployment.
Official docs:
https://developers.cloudflare.com/workers-ai/configuration/bindings/
https://developers.cloudflare.com/workers-ai/platform/pricing/

PRIVACY AND LIMITATIONS
- Chat messages are sent to Cloudflare Workers AI only after endpoint setup.
- The backend does not intentionally store chat history; browser conversation
  context is held in memory and disappears when the page is reloaded.
- Creator notes are still stored only in local browser storage.
- A public chat endpoint can be abused. Before sharing it widely, add Cloudflare
  rate limiting / abuse controls and monitor AI usage.
- Never ask visitors for passwords, payment details, addresses or sensitive data.
- P.A. is an AI assistant, not a guaranteed factual authority.
