# rezart95.github.io: context for website work

Personal website of Rezart Abazi, served by GitHub Pages at https://rezart95.github.io/.
Since November 2026 it is a hand-written static page with no build step:
`index.html`, `styles.css`, `main.js`, `favicon.svg`, self-hosted Geist in
`assets/fonts/`, images in `images/`, and the CV `Rezart_Abazi_AI_Engineer.pdf`, which is
generated from `cv/cv.html` with headless Chrome (see README; keep it to two A4 pages and
never put internal names from `motorola_experience.md` in it).
It was redesigned with Impeccable as a Swiss-grid "annual report" page. Product
truth lives in `PRODUCT.md`, the visual system in `DESIGN.md`, and the
direction contract in `.impeccable/surfaces/index-html.md`. Read those before
changing copy or design. Preview it locally with `python -m http.server 5500`.
It is also an installable PWA (`manifest.webmanifest`, `icons/`, `sw.js`). The
service worker serves images and fonts from its cache first, so **bump `VERSION` in
`sw.js` whenever you change a shipped file**, and bump the `?v=` on `styles.css`
and `main.js` (in `index.html` and in `sw.js` `CORE`) whenever those change.
The page, CSS and JS are fetched network-first, so a deploy never pairs new
HTML with an old stylesheet (that happened on 2026-12-10).

This file sums up the recent work on the owner's other public surfaces
(November 2026), so that website changes stay consistent with them.

## Who he is (confirmed by the owner)

- Headline title: **Senior AI Engineer**. Current employer: Motorola Solutions,
  job title shown everywhere: **AI Engineer** (owner, 2026-12-14; the official
  title is Supply Chain AI Engineer, but do not show it).
  **Rule: the website and the CV always match.** Any change to the CV
  (`cv/cv.html`) that also appears on the site (titles, dates, figures, roles,
  wording of facts) is made on the site in the same change, and the reverse
  (owner, 2026-12-14). On the
  GitHub profile, describe that work generically, with no details. The site's
  Motorola copy comes from `motorola_experience.md` (local only, git-ignored:
  it holds internal figures and names; read its "Do not publish" section first)
  via `PRODUCT.md`: the production supply-chain AI agent, its routed
  multi-agent redesign, MCP tools, the Google Chat app and a supply-risk web
  app, with verified figures. Never publish internal project or product names
  from that document; describe the systems instead (owner, 2026-12-10). This
  file and PRODUCT.md are served publicly by GitHub Pages too.
  At work he uses AWS and partly GCP.
- Previously at ALDI Tech Hub, where he built internal AI solutions on Azure.
- Contact: rezart392@gmail.com · LinkedIn https://www.linkedin.com/in/rezart-abazi/ · GitHub https://github.com/rezart95
- The big picture is **agentic AI, multi-agent systems and RAG**. Cloud
  providers are a detail, not the headline: the owner said explicitly not to
  frame him around AWS or GCP.
- The GitHub banner deliberately leaves out the employer so it stays accurate
  if he changes jobs. A CV-style site can name the current role, but ask the
  owner before putting the employer in hero or headline copy.

## The GitHub profile (github.com/rezart95, repo `rezart95/rezart95`), rebuilt November 2026

What the profile shows now, from top to bottom:

1. **Banner** (`assets/banner.svg`, animated SVG, always dark). On the left:
   "Rezart Abazi" and "SENIOR AI ENGINEER". On the right:
   - a 3D neural network (layers of 3-6-6-3 nodes, gold wireframe) spinning
     on its own axis, with a pulse passing through the layers;
   - three tilted orbits around it. Each satellite carries one keyword:
     AGENTS (gold), MCP, EVALS, GUARDRAILS, RAG, TOOLS, FINE-TUNING, MEMORY,
     CONTEXT, EMBEDDINGS.
2. **Project dock** (`assets/dock/*.svg`), joined under the banner as one dark
   panel: a "MY WORK" tile linking to this website, then seven tiles, most
   important first: MiredheLire, FashionPricing, LegalHub, Footbolski, Fiscal
   Manager, Statement Lens (each with the app's own icon, linking to the live
   product), and FBGC linking to this site's `#thesis` row (since 2026-12-10).
3. Toolbox line: LangGraph · Langfuse · MCP · RAG · Python · FastAPI · Docker ·
   AWS · GCP · Azure.
4. Contact line: LinkedIn · My Website · email.

The profile carries almost no prose, by design: **the website is where the
project stories are told.** That makes the website the place for the
per-project detail below.

To regenerate the banner or dock, use `tools/banner/generate.py` in the
`rezart95` repo (see its README). The icons and Geist fonts it uses are in
`tools/banner/`, so they can be reused here.

### Visual language, if the website should match

- Background: deep space, a radial gradient from `#121726` to `#07080C`, with a
  faint dot grid. Panel `#0A0C12`.
- Lines `#C9CFDC`, dim `#5B6273`, secondary text `#9AA1B0`, ink `#F1F2F5`.
- One accent: gold `#D2B072` (highlight `#F4E6C4`).
- Type: **Geist** Light for the name and words; **Geist Mono**, uppercase with
  wide letter-spacing, for labels.
- Motifs: orbits, instrument tick rings, small callout lines ending in a dot.
  The tone is futuristic, elegant and timeless, not a flowchart.
- Approved by the owner. Directions the owner rejected:
  - an airport departures board;
  - a magazine poster;
  - a gold "sun" core;
  - "AI" spelled out in letters;
  - provider-led framing (AWS/GCP);
  - paragraphs of project text;
  - emojis;
  - a separate "My work" heading floating apart from the banner.

## Voice

Professional but entertaining. No emojis. No AI-sounding filler and no awkward
phrasing (the old profile had "rounding up my knowledge with Terraform"; avoid
that kind of line). Show seniority through decisions and results, not adjectives.

## Featured projects: verified facts (checked against each repo, 2026-11-07)

Only claim what is listed here or what the owner confirms. On the site, do
not name models (Haiku, Sonnet, Opus, Claude) in product copy; describe the
architecture instead (owner, 2026-12-10). None of these
projects uses AWS or GCP; all are self-hosted on Coolify behind Cloudflare.
Never attribute AWS or GCP to a project.

1. **Footbolski** (https://footbolski.org; public repo rezart95/footbolski, the
   public code sample). PWA that runs a weekly pickup football game in Kraków
   for about 20 people, in weekly use since May 2026: waitlist, payment
   tracking, WhatsApp reminders.
   - Team splitting: a LangGraph + Claude splitter in which the model judges
     players and a deterministic exhaustive solver builds the teams; Claude
     then explains the final split.
   - Result: one-shot LLM splits averaged a 1.79 strength gap; the solver
     averaged 0.03.
   - Screenshots are in that repo's `docs/screenshots/`.
2. **MiredheLire** (https://miredhelire.al; private, Illyrian-AI/miredhelire).
   Albanian price comparison. It scrapes Albanian shops and groups their
   offers into canonical products: about 19,730 products from 12 shops in the
   new catalogue on UAT (production still runs older logic). The owner said on
   2026-11-24 it is now over 1 million products; the site shows 1M+.
   - A pipeline of specialised Claude agents:
     - Haiku identity extraction;
     - a Sonnet identity agent on the Claude Agent SDK with MCP tools (catalog
       search, web search, page fetch);
     - Sonnet category placement;
     - an Opus repair agent that opens code-fix PRs (**built, not deployed**).
   - Deterministic checks on every verdict, and a cost ledger with budgets.
   - Stack includes Redis/arq, Next.js and Prometheus.
3. **FashionPricing** (https://fashionpricing.com; private repo fashion-analytics).
   B2B competitive pricing intelligence for Polish fashion brands. It tracks 26
   brands with variant-level price history (over 50 per the owner, 2026-11-24;
   the site shows 50+).
   - AI analyst "Ania" (called Emily until 2026-12-10): LangGraph with a Haiku input guard and a Sonnet ReAct
     agent over 15 read-only analytics tools, traced in Langfuse. Next.js.
   - **No customers claimed.**
4. **Fiscal Manager** (https://fiscalmanager.uk; private repo
   bank-expense-tracker-ai; called Almanac until 2026-11-24, when it got a new
   mark: a round robot head whose right eye is a loupe on the euro sign). Since
   2026-12-10 no product is featured on the site. Turns a household's
   bank statements into a reconciled ledger with analytics and a review queue;
   used by a household of two.
   - Categorisation combines several signals: rules, merchant matching,
     Perplexity web enrichment, Claude batch classification, and a two-framing
     consensus that sends disagreements to human review.
   - The AI analyst chat is **specced, not built**. Never claim it.
5. **Statement Lens** (https://my.fiscalmanager.uk; private repo
   my-finances-analyst; called My Finances Analyst until 2026-11-24). **Not
   shown on the site or the profile dock** since 2026-11-24: the owner finds it
   redundant with Fiscal Manager. Bank
   Millennium statements are read by Azure AI Document Intelligence,
   categorised, and charted in a React dashboard. It runs on 1,328 real
   transactions from October 2019 to January 2022.
   - Recent updates (Nov 2026):
     - the signed-in app was redesigned into sections (Overview, Prices,
       Habits, Merchants, Scan), with a sidebar on desktop and a bottom tab
       bar on mobile;
     - headline yearly totals count spending only;
     - typefaces are Schibsted Grotesk and JetBrains Mono;
     - the landing copy and README were rewritten;
     - 2026-11-24: renamed Statement Lens with a new logo (a magnifier's glass
       passing over a statement page), and versioned from v1.0.0.
   - Mobile screenshots are in that repo's `developers_guide/screenshots/` (overview,
     prices, scan). Demo video:
     https://github.com/user-attachments/assets/44c77343-6916-4af2-86d1-dd8a294d306b
6. **LegalHub** (https://legalhub.al; repo avokati / LegalHub). Albanian legal
   assistant using LangGraph RAG over Albanian legislation.
7. **FBGC** (called ML Thesis until 2026-12-10; repo facebook-gender-classifier,
   going private): a remake of the owner's 2019 bachelor thesis in Statistics,
   asking whether Facebook activity and personality scores predict the gender
   on a profile. In preparation, no public URL: keep the `#thesis` anchor. Its
   icon is the project's punched-card logo.

Dropped and not to be shown: the Restok inventory app and the Fashion
Procurement placeholder.

There are no customers, testimonials, certifications or benchmarks beyond the
ones stated above. Do not invent any.

## More context in sibling repos

- `../rezart95/PRODUCT.md` (local only): the source of the facts above. Its
  Positioning section still stresses the employer and AWS/GCP. That emphasis
  was later superseded by the owner, as described in "Who he is".
- `../rezart95/tools/banner/`: the banner generator, app icons and Geist fonts.
- Each project repo sits next to this one in `C:\Users\re_zi\github_projects\`.
