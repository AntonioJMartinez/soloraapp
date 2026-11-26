# Owning sunrise, sunset and sky planning

Plan written November 11, 2026. Goal: make solora.app the primary web destination
for sunrise, sunset, sunset prediction and sunset planning, for photographers and
stargazers.

Companion docs: [seo-free-stack.md](seo-free-stack.md) for the measurement tooling,
[../SEO_ROADMAP_2026.md](../SEO_ROADMAP_2026.md) for the existing content roadmap.

---

## 1. The verdict first

Solora's technical foundation is genuinely excellent. Its content strategy is aimed
at the wrong target.

You are competing for **"sunset prediction"** with a site built to rank for
**"astronomical events 2026"**. Those are different businesses. Right now Solora is a
marketing site with a blog attached. The sites winning your target queries are
**utilities** — they answer the question on the page, for the user's own city, today.

The gap is structural, not editorial. No amount of better blog posts closes it.

## 2. What I measured on solora.app

Ran the standard foundation checks against the live site, November 11 2026:

| Check | Result |
| --- | --- |
| `robots.txt` live, unmodified by a CDN | Pass — clean, no Cloudflare injection |
| AI search crawlers reachable | Pass — `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Bingbot` all return 200 |
| Training crawlers | All 200 (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot`) — a deliberate choice to revisit, see §7 |
| Apex and `www` redirect to one canonical host | Pass — all four variants resolve to `https://www.solora.app/` in one hop |
| Content in raw HTML without JavaScript | Pass — `<h1>` and body text present, 55 KB |
| Structured data on homepage | Partial — `MobileApplication`, `Offer`, `WebPage`, `Person`. **No `Organization`, no `WebSite`** |
| `llms.txt` | Present and well written — ahead of most sites |
| Lighthouse (measured this session) | Performance 100, SEO 100, best practices 100, accessibility 92–95 |
| Sitemap coverage | **77 URLs in the sitemap, 272 pages in the export** |

Two real findings:

**The sitemap gap.** `app/sitemap.ts` filters blog posts through a
`priorityBlogSlugs` allowlist of 11 slugs. You have 17 posts across 7 locales, plus
eclipse guides, plus trackers — 272 exported `index.html` files, of which 77 are
declared. I can see this was deliberate (commit `c57f8a5`, "Fix localized page
indexing"), and concentrating signal on priority pages is a defensible tactic. But
195 undeclared pages is a lot of orphaned work, and pages absent from the sitemap are
discovered more slowly and recrawled less often. This needs an explicit decision, not
an inherited default: either a page is good enough to declare, or it should be
`noindex` and internally delinked. Half-states are the worst of both.

**Missing `Organization` and `WebSite` schema.** These are the two entity-level types
that tell Google and the AI engines *who you are* as opposed to what one page is
about. For a brand-building goal — "be the main site for sunsets" — this is the
cheapest high-leverage fix on the list. An hour's work.

## 3. What Alpenglow is doing, and why they're winning

I read `alpenglowapp.com/robots.txt` and their `llms.txt`, which are both public and
unusually revealing. This is the clearest competitive picture I could have asked for.

They run **four programmatic page families**, each across **ten locales**
(en, es, fr, it, de, zh, ja, ko, hi, and more):

```
/times/{city}                     sunrise, sunset, golden hour, blue hour,
                                  twilight, solar noon, day length, month table
/times/{city}/{yyyy}/{mm}         every city × every month
/forecasts/sunset/{city}          tonight's sunset quality score, 0–100%
/forecasts/sunrise/{city}         tomorrow morning's score
/sun-direction-calculator/{city}  sunrise and sunset azimuths through the year
/countries/{country}              hub pages listing every city
```

Plus standalone **free tools**: golden hour calculator, blue hour calculator, sunrise
calculator, sun direction calculator. Plus **question-shaped URLs** that match how
people actually search: `/will-sunset-be-good-tonight`, `/sunset-tonight`,
`/sunset-today`.

Then three things almost nobody does yet:

1. **Every page is also Markdown.** Append `.md`, or send `Accept: text/markdown`.
   Their `llms.txt` points at the `.md` variants, not the HTML.
2. **A public MCP server** at `mcp.alpenglowapp.com/mcp` — no auth, read-only, with
   tools `search_cities`, `get_sun_times`, `get_sun_position`, `get_forecast`. An AI
   assistant doesn't scrape them; it *calls* them. They publish a
   `.well-known/ai-catalog.json` for discovery.
3. **A segmented `robots.txt`.** Live-answer bots (`OAI-SearchBot`,
   `Claude-SearchBot`, `PerplexityBot`, `DuckAssistBot`, `MistralAI-User`) get the
   whole site. Training bots (`GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`,
   `Applebot-Extended`) are allowed on marketing pages but **blocked from
   `/forecasts/`, `/times/`, `/countries/` in every locale**. `meta-externalagent`
   and `Bytespider` are blocked outright. They use `Content-Signal` headers.

Read that third point again, because it is the smartest thing on their site: *be
citable in live AI answers, but don't let your programmatic data corpus be absorbed
into model weights for free.* That is a considered position and you should have one.

**Sunsethue**, the other serious player, is on the same model:
`/sunset-today`, `/sunrise-today`, `/golden-hour-today`,
`/golden-hour-today/city/{city}`, `/country/{x}`, plus `/faq`, `/questions`,
`/whitepaper` and a public `/dev-api`.

Solora has none of these shapes. Not a thin version — none.

## 4. The honest tension in the advice

Theo's playbook says plainly that **"city × service template pages"** are what gets
you burned. Alpenglow is doing city pages at industrial scale and beating you with
them. Both are true, and the distinction decides whether this plan works or wastes a
year:

> A city page earns its place when the page's **primary content is unique data about
> that city**. It gets you penalised when the city name is the only thing that
> changes.

`/times/paris` is legitimate: sunrise is at a genuinely different time in Paris than
in Lyon, the month table is real computed data, and the page answers the query
completely. A page reading "Looking for the best sunset app in Paris? Solora is the
best sunset app in Paris" is spam, and no volume of them will ever work.

So the rule for everything below: **every programmatic page must carry computed data
that is correct and specific to its location, or it doesn't ship.**

The thread's other numbers I'd treat as rules of thumb rather than facts, as the
thread itself says: "position 8–15", "5 internal links", "6 of 10 SERP results".
Useful for prioritising, not worth optimising to a decimal.

## 5. The architectural fork

This is the decision that gates everything, and it needs you.

`next.config.mjs` sets `output: 'export'`. Solora is a fully static site on GitHub
Pages — no server, no API routes, no runtime. That has two consequences:

**Deterministic astronomy is free and unlimited.** Sunrise, sunset, golden hour, blue
hour, twilight, solar noon, day length, sun azimuth and elevation are pure functions
of latitude, longitude and date. No API, no key, no cost, no rate limit. You can
generate 50,000 static pages of genuinely correct data at build time with no
dependency on anyone. This is the entire `/times/` and `/sun-direction/` opportunity,
and it is available to you today with the stack you already have.

**Forecast quality is not.** "Will tonight's sunset be good" depends on cloud cover
at altitude, humidity and aerosols, hours ahead. That is live data. A static export
cannot produce it at build time. Three ways out:

| Option | How | Cost | Trade-off |
| --- | --- | --- | --- |
| **A. Client-side fetch** | Page ships static, JS fetches forecast on load | Weather data licence | Content not in raw HTML, so AI crawlers and Googlebot may see an empty forecast — which defeats the point |
| **B. Cloudflare Worker / Pages Function** | Server-render the forecast per request | Free tier is generous | Leaves GitHub Pages; real but contained migration |
| **C. Scheduled rebuild** | GitHub Action rebuilds forecasts every 1–3 hours | Free (Actions minutes) | Staleness, and a large commit-free rebuild loop to design |

I recommend **B**, but not yet — it's Phase 4. Phases 1 to 3 need none of it and are
where the compounding happens.

One cost to name plainly: **Open-Meteo, the obvious free weather API, is licensed for
non-commercial use only.** Commercial use needs a paid plan, and its data is CC BY 4.0
so attribution is required either way. I could not confirm the price on their own
site. Solora is a commercial app, so this is a real line item, not a free lunch —
**unless the iOS app already licenses a weather source, in which case the web should
reuse it.** I don't know what the app uses. That's question 1 in §9.

## 6. The plan

Sequenced so each phase is shippable alone and the early ones need nothing from
anyone but you and me.

### Phase 0 — Foundation fixes (this week, ~1 day)

Small, certain, and they make everything after them worth more.

1. Add `Organization` and `WebSite` schema sitewide. `WebSite` gets a
   `potentialAction` / `SearchAction` once you have site search.
2. Resolve the 77-vs-272 sitemap decision. My recommendation: declare every page that
   is genuinely good, and `noindex` + delink the rest. I can produce the audit — word
   count, internal links in and out, and current GSC impressions per page — and
   propose a verdict for each, for you to approve.
3. Fix the three accessibility defects already documented in
   [seo-free-stack.md](seo-free-stack.md) §3, then raise the Lighthouse assertion to 100.
4. Set up **Bing Webmaster Tools** and turn on **IndexNow**. Ten minutes, and Bing's
   AI Performance report is the only free first-party data on which AI answers cited
   you. Scripts are ready; it needs your key.
5. Decide the training-crawler position (§7) and rewrite `app/robots.ts` to match.

### Phase 1 — The sun times engine (weeks 2–5)

The moat. Entirely static, zero marginal cost, no third-party dependency.

6. Add an astronomy module. The repo has only `date-fns` today, and no azimuth or
   solar-noon math — I checked. Either vendor a small solar-position implementation
   with a test suite, or add `suncalc`. I'd write it with tests and validate against
   published USNO values, because being *the* authority means being right to the
   minute and being able to show it.
7. Build a city dataset: name, country, admin region, lat, long, IANA timezone,
   population. Start at **300–500 cities**, not 10,000. Enough to prove the model and
   to measure which page shapes earn impressions before you scale.
8. Generate these families via `generateStaticParams`:
   - `/sun-times/{city}` — today's sunrise, sunset, golden hour, blue hour, civil,
     nautical and astronomical twilight, solar noon, day length, plus the full month
     table
   - `/sun-times/{city}/{yyyy}/{mm}` — month archives, added selectively
   - `/sun-direction/{city}` — sunrise and sunset azimuth through the year, which is
     the question photographers actually have, and the one Solora's AR and 3D terrain
     features uniquely answer
   - `/sun-times/{country}` — hubs linking every city
9. Each page must carry: the computed data as its main content in raw HTML, the method
   and its stated accuracy, a visible "calculated for" date, `Place` and `Dataset`
   schema, internal links to the relevant feature page, and a genuine reason to open
   the app (AR sun path, 3D terrain, saved locations) rather than a generic CTA.

Three locales first (en, es, de), not all seven. Prove it, then scale.

### Phase 2 — Free tools and answer pages (weeks 4–8, overlaps Phase 1)

10. Client-side calculators, each a real page that ranks: golden hour, blue hour,
    sunrise/sunset time, sun direction, day length. These are pure math — no API.
11. Answer pages on the exact question phrasings, answered in the **first 40–80 words,
    naming Solora**, because AI engines lift passages rather than pages:
    - "Will the sunset be good tonight?" — and this one must explain the *method*,
      which is where you can beat everyone: Solora's actual forecast inputs
    - "What time is sunset today?"
    - "What is golden hour / blue hour?"
    - "Which direction does the sun set?"
    - "How do I photograph a sunset?"
    - "Best time to photograph the Milky Way"
12. One **comparison page family**, written to the playbook's rules: 5–8 options,
    every price taken from the vendor's own page with a "checked on" date, one real
    drawback for each option including Solora's own, and Solora not ranked first in
    its own list. Candidates: "best sunset prediction apps", "best sun tracker apps",
    "Solora vs PhotoPills", "Solora vs Sun Surveyor", "Alpenglow alternatives".
    These are the pages people read immediately before choosing, and they are where
    85% of AI citations go.
13. Add **one thing the top 10 results don't have.** This is the single highest-value
    item in the plan and only you can authorise it: publish a **measured accuracy
    report** for Solora's sunset-quality forecast. Log predictions against outcomes
    for 90 days across a set of locations, publish the method, the sample size and
    the hit rate — including where it does badly. Nobody in this category has
    published real accuracy data; I checked, and every "most accurate" claim in the
    market is unsupported marketing. One honest number, with a method, makes Solora
    the citable source in a field of claims. It is also exactly the kind of asset that
    `SEO_ROADMAP_2026.md` already says you won't publish without evidence — so this
    is how you earn the right to the claim.

### Phase 3 — The AI surface (weeks 6–10)

14. Serve a **Markdown variant of every page**. With a static export this is just a
    second emitted file per route, which is easy — a `.md` beside each `index.html`.
    Point `llms.txt` at the `.md` URLs, as Alpenglow does.
15. Expand `llms.txt` to cover the new families with URL patterns, and add
    `/.well-known/ai-catalog.json`.
16. Publish a **dated fact sheet** — price, platforms, features, what the forecast
    does and does not do — then query ChatGPT, Claude, Perplexity and Gemini about
    Solora, log every wrong claim, trace it to the page that caused it, and fix it
    there. Only call it fixed after it's been clean two months running.
17. Build the **AI visibility log**: 20–30 real buyer questions, run twice per engine,
    logged out, recorded as counts not percentages. I can script the logging; the
    runs need a human or your own API keys (§9).

### Phase 4 — Live forecasts on the web (weeks 10+, needs the §5 decision)

18. Migrate to Cloudflare Workers or Pages Functions, keeping the static pages static.
19. `/sunset-forecast/{city}` and `/sunrise-forecast/{city}`, server-rendered so the
    score is in the raw HTML.
20. Consider your own public MCP server. Alpenglow has shown the shape works, and
    Solora's astronomy data is better than theirs — but do this only once Phases 1–3
    are earning, because it's a surface to maintain forever.

### Phase 5 — Links and mentions (continuous, from week 4)

21. 20–30 directories and launch platforms, identical name, one-line description and
    logo everywhere. Not 300.
22. `"Solora" -site:solora.app` for unlinked mentions, and ask for the link.
23. "Best sunset app" lists that name your competitors but not you: 120–180 word
    pitch with evidence, one follow-up after a week, then stop.
24. Photography communities as yourself, disclosed, at most one mention per community
    per week. The accuracy report from item 13 is what makes these posts welcome
    rather than spam.

Explicitly **not** doing: link exchanges, 30-articles-a-month generation, paid Reddit
tasks, or city × keyword pages without unique data. The playbook is right about these
and they are the fastest way to lose a domain that currently has a clean record.

## 7. The training-crawler decision

Right now every bot gets everything. Once Phase 1 exists, you'll have a large corpus
of computed astronomical data that cost you real work. Three positions:

- **Status quo** — everything open. Maximum reach, zero leverage.
- **Alpenglow's split** — live-answer bots everywhere, training bots kept out of the
  programmatic data. Stay citable today, don't donate the corpus.
- **Fully open with `Content-Signal`** — declare intent, enforce nothing.

I'd take the middle one, for the same reason they did. But it is a business call about
your own data, so it's yours. Note it needs real care: a mistake in `robots.ts` that
blocks `OAI-SearchBot` instead of `GPTBot` makes you vanish from AI search, which is
why item 5 sits in Phase 0 where it gets attention, not bundled into a bigger change.

## 8. What I have access to, and what I'd use it for

Being precise about this, since you asked.

**Already working in this repo**

- The codebase, with read and write access. All page generation, schema, routing,
  `robots.ts`, `sitemap.ts`, the astronomy module and the build pipeline are things I
  can simply do.
- `pnpm run seo:validate` — existing export audit.
- `pnpm run seo:lighthouse` and Lighthouse CI in the deploy workflow. Verified
  working this session.
- `pnpm run seo:gsc` and `pnpm run seo:bing` — built and verified this session, idle
  until you supply keys.
- Git, GitHub Actions, the full build.

**Available to me, no setup needed**

- **Web search and page fetching.** How I did the Alpenglow and Sunsethue teardowns.
  I can check live SERPs, which is the playbook's §3 test — "Google the query first,
  count how many of the top 10 are the same page type" — without any keyword tool.
- **A real browser.** For pages that block plain HTTP clients, and for reading SERP
  features (video rows, AI Overviews, People Also Ask) as a user sees them.
- **`curl` against the live site.** Every §2 foundation check, repeatable as a script.
- **Installed SEO skill sets** in this session: `seo-audit`, `ai-seo`,
  `schema-markup`, `programmatic-seo`, `site-architecture`, `content-strategy`,
  `competitor-market-research`, `copywriting`, `competitor-alternatives`. These cover
  most of what the 48-skill libraries in the thread provide.
- **App Store Connect tooling** (`asc-*` skills) — ASO audits, metadata and keyword
  localisation across all locales. Worth noting because App Store search is a second
  front on the same positioning, and it's free.

**What I cannot do**

- Read your Search Console or Bing data without credentials. Everything in the
  measurement loop is blocked on this.
- Query ChatGPT, Perplexity or Gemini as a logged-out user to log citations. I can
  script the logging and define the question set; the runs need a human or API keys.
- Know Solora's real forecast accuracy, its weather data source, or its licence terms.
- Publish anything, post anywhere, or commit without your say-so.

## 9. What I need from you

Ordered by what unblocks the most.

**To start immediately (10 minutes)**

1. **Bing Webmaster Tools API key** — `bing.com/webmasters` → Settings → API Access →
   Generate. Import the property from Search Console so you skip re-verification, and
   enable IndexNow while you're there. Steps are in
   [seo-free-stack.md](seo-free-stack.md) §2.
2. **Google Search Console service account**, following
   [seo-free-stack.md](seo-free-stack.md) §1. The step people miss is adding the
   service account's email as a user in Search Console itself.

With those two I can give you, within a day: which queries Solora already ranks 8–20
for, which pages have impressions but no clicks, which of the 195 undeclared pages
have any traction at all, and a ranked list of what to build first based on your real
data instead of my inference.

**Decisions only you can make**

3. **What weather data does the iOS app use, and what does its licence allow on the
   web?** This decides whether Phase 4 costs nothing extra or needs a new contract.
4. **The §5 architecture call**: stay on GitHub Pages and keep forecasts in-app only,
   or move to Cloudflare and compete on live forecast pages. You can defer this until
   Phase 3 — but not past it.
5. **The §7 training-crawler position.**
6. **Is item 13 — the published accuracy report — something you'll back?** It's the
   strongest differentiator available and the only one no competitor can copy without
   doing the work. It also means publishing numbers that may be unflattering. If the
   answer is no, say so now and I'll build the plan without it; it changes what Phase
   2 can claim.
7. **Scope of the city list.** 300–500 cities to start is my recommendation. If you
   want 5,000 I'd push back until Phase 1 has three months of data.

**Useful whenever you have it**

8. **15–30 real questions** from App Store reviews, support email and user messages —
   actual phrasings, not imagined ones. These become both the answer pages in Phase 2
   and the AI visibility question set in Phase 3. Your inbox is better source material
   than any keyword tool.
9. Whether `priorityBlogSlugs` was a considered editorial choice or a stopgap. Changes
   whether I propose pruning or expanding.

## 10. What success looks like, and when

Judging anything sooner than this is noise, per the playbook and in my experience:

- **Month 1** — Foundation closed, measurement running, Phase 1 shipping. Success is
  *coverage*: pages indexed, crawl errors at zero, a real baseline recorded.
- **Month 3** — The sun times engine indexed across three locales. Success is
  impression growth on city and tool queries, and the first "position 8–20" cohort
  worth optimising. Not traffic yet.
- **Month 6** — Answer and comparison pages maturing, accuracy report published,
  AI citation log showing a trend across engines rather than a single reading.
- **Month 12** — The test is simple and binary: ask ChatGPT, Claude, Perplexity and
  Gemini "will the sunset be good tonight" and "best sunset prediction app", logged
  out, and see whether Solora is named. Today it is not. Alpenglow is.

## 11. What I'd push back on

Three things, so they're on the record rather than discovered later.

**This plan is a quarter of work, not a sprint.** Phase 1 alone is weeks of real
engineering — an astronomy module that is right to the minute, a city dataset, a page
family across locales. If the available time is a weekend, do Phase 0 and items 10–12
only, and skip the programmatic engine. A half-built city-page system is worse than
none, because it ships thin pages under your own domain.

**Seven locales is probably too many right now.** You have 7, Alpenglow has 10, and
yours are spread across content that isn't yet winning in English. I'd rather see
three locales deep on the sun times engine than seven shallow. Breadth is the
easiest thing to add later and the hardest to withdraw.

**"Main site for sunrise and sunset" and "for photographers and stargazers" pull
apart.** "What time is sunset in Madrid" is a general-audience utility query with
enormous volume and almost no purchase intent. "Sunrise azimuth for a December
shoot with 3D terrain" is a photographer query with small volume and high intent.
The utility pages build the authority; the photographer pages convert. The plan does
both deliberately — Phase 1 is reach, Phase 2 is intent — but if you have to choose,
the photographer and stargazer wedge is where Solora's actual product advantage
lives, and it's a defensible niche. Being the general sunset-times site means
competing with timeanddate.com on volume, which is not a fight worth picking.
