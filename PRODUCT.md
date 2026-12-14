# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS and a little vanilla JS, served as-is by GitHub Pages (no build step). Chosen by the owner on 2026-11-07, replacing the HTML5 UP template (jQuery, Sass theme, leftover `elements.html` / `generic.html`).

## Users

- **Primary: recruiters and hiring managers for senior AI engineering roles.** They arrive from LinkedIn, the CV or a job application, on desktop or phone, and decide in under a minute whether Rezart is a senior AI engineer worth a call. Job: confirm seniority, current role and real shipped work, then reach him or download the CV.
- **Secondary: engineers** checking the work behind the claims (live products, the public Footbolski repo).

## Product Purpose

The personal website of Rezart Abazi, Senior AI Engineer, at https://rezart95.github.io/. It is the long-form companion to the GitHub profile: the profile carries almost no prose by design, so **the website is where the role and project stories are told.** Success: a recruiter leaves knowing what he builds (agentic AI, multi-agent systems, RAG), that it runs in production at scale, what he has shipped on his own, and how to contact him.

## Positioning

A working engineer who ships production AI: at Motorola Solutions a multi-agent system used by a 1,500-person supply-chain department and an agentic app for supply-chain risk management, and on his own five live products he built and runs end to end. The headline is agentic AI, multi-agent systems and RAG. Cloud providers are a detail, never the headline (owner's explicit instruction: do not frame him around AWS or GCP).

## Operating Context

- First impression for recruiters; often opened on a phone from LinkedIn.
- Most project repos are private, so project links go to live products; Footbolski (rezart95/footbolski) is the public code sample.
- Sibling surfaces that must stay consistent: GitHub profile (repo `rezart95/rezart95`), CV PDF, LinkedIn.

## Capabilities and Constraints

### Identity
- Name: Rezart Abazi. Title: **Senior AI Engineer**. Based in Kraków, Poland.
- Contact: rezart392@gmail.com · LinkedIn https://www.linkedin.com/in/rezart-abazi/ · GitHub https://github.com/rezart95
- The **hero leads with the name**, "Rezart Abazi", with "Senior AI Engineer" as a smaller line under it (owner, 2026-12-10, replacing the title-only hero of 2026-11-07). The employer is named first in the experience section.

### Experience (confirmed)
1. **Motorola Solutions**, title shown **AI Engineer** (owner, 2026-12-14; the site and CV always match), **Feb 2026 – present**, Kraków. Source of truth since 2026-12-10: `motorola_experience.md` in this folder (local only, git-ignored: it holds internal figures, ticket keys and names that must never be published; read its section 12 before writing anything).
   - **The supply-chain AI agent**: a production LangGraph text-to-SQL agent for supply chain; MCP tool servers for the data catalog and the warehouse (read-only SQL guard); per-user data access enforced in the data layer; web chat and a Google Chat app he built end to end; Langfuse tracing and evaluation; AWS and Kubernetes delivery; penetration-test fixes, SonarQube and SBOM.
   - **Leading the routed multi-agent redesign** (in progress): a fast router picks the domains a question needs, one specialist writes the SQL; designed from 2,700+ production traces; A/B evaluation before release; 1,000+ automated tests.
   - **A supply-risk platform** (owner, 2026-12-10: not just a web app): connects many supply-chain data sources, with agents that suggest to business users what to do when components reach critical levels; he architected it from proof of concept to a private AWS deployment with Okta. (This replaces the 2026-11-24 "agentic app for supply-chain risk management" wording.)
   - Site figures (owner chose the verified numbers, 2026-12-10): **18,000+ questions since launch** and **900+ active users** (owner's current figures, 2026-12-10, replacing 13,000+ and 300+), **190+ merged pull requests**, **1,000+ automated tests**; in production since July 2026. The earlier 14,000+ / 800+ / 50,000+ / ~20 s / "about 1,500 people" are retired (the measured median answer time is longer than 20 s and is internal). The document asks to confirm user and question counts with his manager; the owner chose to publish them.
   - Never publish: internal project and product names (describe them instead: "a production AI agent", "a supply-risk platform"), dollar costs, latency or token figures, schema or table names, colleague names (owner, 2026-12-10).
   - Uses AWS and partly GCP at work (detail only, not headline).
2. **ALDI Nord** (display name; internally ALDI Tech Hub), AI Engineer, **Dec 2023 – Jan 2026**, Kraków. Customer-care RAG chatbot (Salesforce knowledge base via API, Azure AI Foundry, Databricks Vector Search, OpenAI embeddings); FastAPI service integrating answers into the internal customer-care tool; contributed to the organisation-wide AI strategy and use-case selection; improved the internal A/B testing platform.
3. **Procter & Gamble**, AI Engineer, Nov 2022 – Dec 2023, Warsaw. Refined dynamic-bidding ML algorithms with the Data Science team across 2,000+ e-commerce campaigns (Amazon, Walmart, Target): 20% cost savings for similar or better share of shelf. Extended data pipelines (SQL, Azure, Argo); Prometheus/Grafana monitoring of scraped-data quality.
4. **Dyvenia**, Data Engineer, Nov 2021 – Nov 2022, Kraków. SAP-to-Azure Data Lake ingestion (Python, Prefect); PDF extraction with Azure Form Recognizer; geospatial SQL models for marketing campaigns.
5. **Citi**, Data Analyst (Middle Office), Dec 2020 – Nov 2021, Warsaw. Fund order settlement, SQL Server; Python automation of Excel reporting.
6. University of Padova, Data Scientist (research), Nov 2018 – Jul 2019. Optional on the site.

### Education
- University of Warsaw, Master in Data Science.
- University of Padova, Bachelor in Statistics.

### From the owner's CV (Rezart_Abazi_AI_Engineer.pdf)
- Languages: English, Italian, Albanian.
- Dyvenia: geospatial SQL models for marketing campaigns across Northern and Southern Europe.

### Featured projects (verified in each repo, 2026-11-07)
None uses AWS or GCP; all are self-hosted on Coolify behind Cloudflare. Never attribute AWS or GCP to a project.

1. **Footbolski**: https://footbolski.org, public repo rezart95/footbolski. PWA running a weekly pickup football game in Kraków for about 20 people, in weekly use since May 2026: waitlist, payment tracking, WhatsApp reminders. LangGraph + Claude team splitter: the model judges players, a deterministic exhaustive solver builds the teams, Claude explains the split. One-shot LLM splits averaged a 1.79 strength gap; the solver averages 0.03.
2. **MiredheLire**: https://miredhelire.al (private). Albanian price comparison: scrapes Albanian shops and groups offers into canonical products, about 19,730 products from 12 shops in the new catalogue on UAT (production still runs older logic); owner, 2026-11-24: now over 1 million products. Pipeline of specialised Claude agents: Haiku identity extraction; Sonnet identity agent on the Claude Agent SDK with MCP tools (catalog search, web search, page fetch); Sonnet category placement; Opus repair agent that opens code-fix PRs (**built, not deployed**). Deterministic checks on every verdict; cost ledger with budgets. Redis/arq, Next.js, Prometheus.
3. **FashionPricing**: https://fashionpricing.com (private). B2B competitive pricing intelligence for Polish fashion brands; tracks 26 brands with variant-level price history (owner, 2026-11-24: now over 50). AI analyst "Emily": LangGraph, Haiku input guard, Sonnet ReAct agent over 15 read-only analytics tools, traced in Langfuse. Next.js. **No customers claimed.**
4. **Fiscal Manager** (called Almanac until 2026-11-24, new robot-and-loupe mark): https://fiscalmanager.uk (private repo bank-expense-tracker-ai). Turns a household's bank statements into a reconciled ledger with analytics and a review queue; used by a household of two. Multi-signal categorisation: rules, merchant matching, Perplexity web enrichment, Claude batch classification, and a two-framing consensus that sends disagreements to human review. The AI analyst chat is **specced, not built**: never claim it.
5. **Statement Lens** (called My Finances Analyst until 2026-11-24): https://my.fiscalmanager.uk (private). Not shown on the site since 2026-11-24 (the owner considers it redundant with Fiscal Manager); back on the profile dock since 2026-12-10 at the owner's request. Bank Millennium statements read by Azure AI Document Intelligence, categorised, charted in a React dashboard; 1,328 real transactions, Oct 2019 – Jan 2022.
6. **LegalHub**: https://legalhub.al. Albanian legal assistant, LangGraph RAG over Albanian legislation.
7. **FBGC** (called ML Thesis until 2026-12-10; repo rezart95/facebook-gender-classifier, going private): a remake of the owner's 2019 bachelor thesis in Statistics (University of Padova): can Facebook activity and personality scores predict the gender on a profile? In preparation, **no public URL**: the row and the dock tile stay on this site's `#thesis` anchor. Logo: a punched card whose red logistic curve separates filled from open punches.

Dropped, never shown: Restok inventory app, Fashion Procurement placeholder, "AI Lawyer" at avokatiyt.al (superseded by LegalHub), the old onrender.com demo links.

### Toolbox (matches the GitHub profile)
LangGraph · Langfuse · MCP · RAG · Python · FastAPI · Docker · AWS · GCP · Azure.

### Owner decisions, 2026-11-08 (override the repo-verified figures for display)
- Tone: **not job-seeking.** The owner does not want to read as waiting to be picked by a recruiter. No hiring asks; the contact block is a quiet row (email in body size, LinkedIn, GitHub, CV), never a headline.
- Display figures confirmed by the owner: FashionPricing **30+ brands**; My Finances Analyst **1,400** transactions (rounded from 1,328); MiredheLire **100,000+ products** shown explicitly as the catalogue's target, not as the current count. The test-environment footnote is dropped.
- **Almanac is the featured product**, presented as its next stage: a multi-agent system that runs the household's finances (analyst with 15 read-only tools from plan 3A; forecasting, goal-driven savings plans and live mortgage-rate research from the AI financial analyst roadmap; tools over MCP; per-member scopes; writes need a person's confirmation). It is **in development** and must always be labelled so; its phone screen is a concept with illustrative figures. The four agent roles (Analyst, Forecaster, Planner, Researcher) are the site's framing of that roadmap.
- **LegalHub**: RAG with spatial and temporal awareness (where a rule applies, when it was in force), per the owner.
- Footbolski is a regular product row, not the feature (owner: too simple to headline).
- Motorola framing (owner, 2026-11-08): call it "an internal multi-agent system for the supply-chain department", not a "text-to-SQL agent", which undersells it. Text-to-SQL is one capability, described inside "What I built".
- Footbolski's strength-gap chart is removed; contact shows "Email" rather than the address.
- The site is installable as a PWA (manifest, icons in `icons/`, offline cache in `sw.js`). The app icon and favicon are an "RA" monogram (Geist SemiBold, outlined, on the graphite tile with a short gold rule), chosen by the owner over the earlier orbit mark.
- Motorola Solutions logo: the owner-supplied stacked logo, recoloured for the dark band (`images/logos/motorola-solutions-on-dark.png`).

### Owner decisions, 2026-11-24 (override the earlier display figures)
- Display figures: MiredheLire **1M+ products** (a current count per the owner, no longer a target); FashionPricing **50+ brands**.
- Almanac is renamed **Fiscal Manager** with a new mark; the featured block, concept screen and links use the new name and https://fiscalmanager.uk.
- **Statement Lens (My Finances Analyst) is removed** from the site and the profile dock as redundant with Fiscal Manager. Its row is replaced by the **ML Thesis** placeholder (`#thesis`), whose icon is a placeholder mark (a classifier's S-curve between two classes of points) until the project has its own.
- The cover and meta copy count **five** products.
- Motorola: the supply-chain risk management app sits under "What I built" as "Also at Motorola"; the key figures belong to the multi-agent system only.

### Owner decisions, 2026-12-10
- **No featured product.** Fiscal Manager is not the owner's favourite, and the concept phone screen showed nothing agentic, so the featured block and the phone are gone. All products are equal entries in a two-column grid, in the profile dock's order: MiredheLire, FashionPricing, LegalHub, Footbolski, Fiscal Manager, FBGC.
- **No model names** in product copy (owner, for MiredheLire; applied to every entry for consistency). MiredheLire is "an orchestrated agentic system" that runs everything.
- FashionPricing's analyst is now called **Ania**.
- **LegalHub** copy describes the live LangGraph graph (router picks intent and codes, code-filtered retrieval, cited answer with a grounding self-grade, weak answers to a lawyer's review queue) and names the structure- and time-aware legal graph (SAT-Graph RAG) as next: on 2026-12-10 it exists only as a learning plan in the repo, not as code. Figure: 4,684 articles (repo README).
- **FBGC** has no "In preparation" label; its entry is written from the repo README (2019 thesis 80.6% = 50 of 62 vs 49 for one class; honest ROC-AUC 0.757; 367 DPSS participants; privacy by design).
- The **Motorola section is too long**; the owner will supply a new description from work. Do not rewrite it before then. (Done the same day from `motorola_experience.md`: see below.)

### Owner decisions, 2026-12-11
- A **Share** button sits next to CV in the masthead: the system share sheet (WhatsApp, LinkedIn, email…) where the browser or installed app has one, otherwise it copies https://rezart95.github.io/ and reads "Link copied"; hidden without JavaScript.
- The cover's empty top-left holds an animated **orbit diagram** of an agentic system (orchestrator; agents, RAG, MCP tools, memory, evals, guardrails), chosen by the owner from three Gemini mock-ups (option B, "more modern and less targeted to one workplace"). Generic: no employer systems or internal names. Generated mock-ups were references only; the shipped diagram is code.

### Owner decisions, 2026-12-10 (after the critique)
- **Cover:** name ~84px, "Senior AI Engineer" ~40px in full ink (400), pitch ~19px; mobile 51 / 28 / 17px. "Senior AI Engineer" stays as the headline; the Motorola block and JSON-LD say AI Engineer, as the CV does.
- **Positioning:** the site sells his agentic, RAG and infrastructure (solution-architect) abilities, not the apps. Project copy leads with the agentic architecture; unbuilt parts are named and marked "in development".
- **Projects** chapter is titled "My projects" (nav: Projects): one ledger row per project, equal copy length (what ~20 words, how ~35-40), and a figure on every row: MiredheLire 1M+ products, FashionPricing 50+ brands, LegalHub 4,500+ articles (4,684 rounded down), Footbolski 60+ users, Fiscal Manager 10K+ transactions, FBGC 367 participants (owner figures for Footbolski and Fiscal Manager).
- **Fiscal Manager** is presented as an agentic household-finance platform (analyst, forecaster, planner, researcher over MCP, writes need confirmation): **in development**; running today is the reconciled ledger and multi-signal categorisation.
- **LegalHub** is presented as moving to **SAT-Graph RAG** (structure- and time-aware graph of codes, articles, dated versions, amendments as events): **in development**; the live LangGraph agent routes, quotes and self-grades.
- The contact row is four icons on one line (email, LinkedIn, GitHub, CV), each with an accessible name; the email address shows as the tooltip (owner, 2026-12-14). Tap targets on project links are 44px. No footer and no "updated" date: the site must never look dated (owner, 2026-12-11).

### Owner decisions, 2026-12-10
- The ML Thesis placeholder is now **FBGC**, with the project's own punched-card logo, on the site and the profile dock. It has no public URL; keep the `#thesis` anchor.
- Profile dock order (most important first): MiredheLire, FashionPricing, LegalHub, Footbolski, Fiscal Manager, Statement Lens, FBGC. Statement Lens is back on the dock only, not on the site.
- Profile and site toolbox drop PostgreSQL, React and Fine-tuning; the website link on the profile reads "My Website".

## Brand Commitments

- Voice: professional but entertaining. No emojis. No AI-sounding filler or awkward phrasing (e.g. "rounding up my knowledge with Terraform"). Seniority shown through decisions and results, not adjectives.
- Owner's brief for the site (2026-11-07): modern, timeless, oriented to technology but not nerdy.
- The GitHub profile's visual language (dark deep-space panel, single gold accent, Geist / Geist Mono, orbit motifs) is approved by the owner for that surface. Geist fonts and app icons live in `../rezart95/tools/banner/`.
- Directions the owner rejected on the profile: airport departures board, magazine poster, gold "sun" core, "AI" spelled out in letters, provider-led (AWS/GCP) framing, paragraphs of project text, emojis.

## Evidence on Hand

- Photo: `images/portrait.webp`, a crop of the owner's original Data Science Summit photo with the lanyard removed by the owner (2026-11-08). Older photos deleted.
- Company logos: `images/aldi-nord.png`, `proctergamble.png`, `dyvenia.png`, `citi.png` (keep); Motorola Solutions logo to be added as `images/motorola-solutions.*` from Wikimedia Commons.
- CV: opens in an in-page viewer (pdf.js) with a direct download as `Rezart_Abazi_CV.pdf` (owner, 2026-12-11). `Rezart_Abazi_AI_Engineer.pdf`, rebuilt 2026-12-11 from `cv/cv.html` (two A4 pages, Geist): headline Senior AI Engineer; Motorola as "AI Engineer" (owner, 2026-12-14; same as the site) with the site's figures; ALDI, P&G, Dyvenia, Citi, Padova; projects MiredheLire, FashionPricing, LegalHub, Fiscal Manager; skills, certifications (AI-900, DP-900, AIE University), education, languages, interests; phone included (owner's choices).
- Project screenshots: footbolski repo `docs/screenshots/{landing,match,teams}.png`; my-finances-analyst repo `developers_guide/screenshots/` (overview, prices, scan). App icons in `../rezart95/tools/banner/icons`.
- No customers, testimonials, certifications or benchmarks beyond those stated above. Do not invent any.
- Contact form: removed by owner's choice; contact is email + LinkedIn + GitHub.

## Product Principles

1. Every claim traceable to a repo or to the owner's confirmation.
2. Production results first: users, volume, measured outcomes.
3. Live products over badges and skill bars.
4. Skimmable in one screen on a phone; detail is there for those who look.
5. AI systems are the headline; tools and clouds are supporting detail.
