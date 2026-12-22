PRUTHVIKGANA.COM — V4.0 AURELUX CREATOR EXPERIENCE

V4.0 adds a broader, more premium multi-page experience while preserving the existing project content and P.A. integration.

NEW IN V4.0:
- Ten new destinations: Launchpad, Experience, Case Study, Timeline, Achievements, Observatory, Archive, Design Principles, Community and Field Notes.
- Premium midnight-navy visual system with electric-blue and platinum highlights, glass-like surfaces, refined spacing and responsive layouts.
- Expanded homepage navigation and global quick-jump destinations.
- Hidden decode easter egg: on the homepage, type the word "decode" to reveal the retained var_flow_error message. It is not shown during normal browsing.
- New project case study explains current goals and constraints without claiming unfinished features are complete.

PRUTHVIKGANA.COM — V4.0 AURELUX CREATOR EXPERIENCE

A responsive, mobile-first luxury-premium creator experience with 33 pages, including Creator Studio, Creator Universe, project case study, timeline, observatory, archive and community sections.

New in V3.0:
- Added Creator Studio with a browser-local task board and end-of-session review.
- Refined visual system, spacing, page hero sections, cards, focus states and mobile layouts.
- Added Creator Studio to global navigation, quick jump and terminal page navigation.
- Updated visible version labels to V3.0.
- Updated bundled Worker reference to support OpenAI-compatible choices responses and a configurable MODEL_ID.

Included from 2.5:
- Creator Universe hub linking the main project and workspace modules.
- Persistent local display preferences: reduced motion, ambient glow and focus mode.
- Global quick dock, scroll progress indicator and creator attribution on every page.
- P.A. local notes panel. Notes are saved only in this browser/device using local storage.
- Keyboard shortcut Ctrl/Cmd + K for quick navigation.
- Improved atmospheric styling and responsive layouts.

Important limitations:
- P.A. can use the configured Cloudflare AI backend. Some identity and note features also have local browser behaviour.
- P.A. notes are local to this browser and do not sync across devices.
- Terminal is a portfolio-only command sandbox; it does not run device commands or arbitrary code.
- The website frontend contains no provider API key. The separately deployed Cloudflare Worker uses the Workers AI binding.

Deploy from Android:
1. Extract this ZIP using a file manager.
2. Upload/replace the website files in your GitHub repository.
3. Keep index.html at the root and preserve the css/ and js/ folders.
4. Vercel should redeploy after the GitHub push. Use the Other preset; no build command is required.

Privacy:
- Saved P.A. notes and display preferences stay in this browser's local storage.
- Vault access remains controlled by Google Drive permissions.
- Do not put passwords, API keys or private files in the public repository.

CREATOR STORY UPDATE (2.5)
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


V3.0 DATA NOTES
- Creator Studio tasks and review notes are stored only in this browser/device using localStorage. They do not sync.
- The P.A. frontend endpoint remains configured in js/pa-config.js.
- Cloudflare Worker deployment is separate from Vercel website deployment. If you use the bundled pa-backend/worker.js, verify MODEL_ID in Cloudflare before deploying. Never publish account tokens or secrets.
- The public website should contain no private files or credentials.


ULTIMATE EDITION 5.0 — IMMERSIVE EXPANSION
- New dedicated skyline.html project showcase connected to the official SKYLINE ROLEPLAY website.
- Cinematic CSS 3D-inspired city scene, layered rings, animated core and responsive gallery.
- Subtle pointer tilt on supported desktop devices; no forced motion on touch or reduced-motion settings.
- Added SKYLINE ROLEPLAY to global sidebar and quick navigation.
- Expanded homepage with flagship project and immersive experience sections.
- Official site currently lists Android, v1.0.0 and online server status; player/citizen telemetry is pending, so no fabricated live counts are shown.
- Existing P.A. Worker and hidden decode easter egg retained.


ULTIMATE EDITION 5.1 — P.A. INTELLIGENCE WORKSPACE
- Rebuilt the P.A. page as a premium glass-style assistant workspace with a dimensional P.A. avatar.
- Added multiple conversations with local browser persistence, switching, deletion and export to a text file.
- Added per-answer copy and optional text-to-speech controls. Voice input is available where the browser supports Web Speech recognition.
- Added clearer response/loading states and a 45-second request timeout.
- Preserved the configured Cloudflare Worker endpoint and creator/owner identity answers.
- Updated the Worker system context with the official SKYLINE ROLEPLAY website and guidance not to invent live player telemetry or claim unfinished features are complete.
- Conversation history and creator notes remain local to the browser/device; they do not sync across devices. AI messages are sent to the configured Worker when a user submits them.
- The Worker remains a separate Cloudflare deployment. Updating this website ZIP does not redeploy the Worker.
- Voice features depend on browser support and permissions. Text chat remains available without voice support.
