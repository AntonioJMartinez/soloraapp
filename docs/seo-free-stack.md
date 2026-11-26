# Free SEO data stack

Updated: November 11, 2026

Everything here costs nothing. No DataForSEO key, no Ahrefs seat, no subscription.
The trade-off is honest: these sources give **measured data about solora.app** and
Bing's view of the web. They do not give competitor traffic estimates.

| Capability | Source | Cost |
| --- | --- | --- |
| Queries, clicks, impressions, average position | Google Search Console API | Free |
| Rank tracking over time | GSC snapshots committed to `seo-data/gsc/` | Free |
| Backlinks and referring pages | Bing Webmaster Tools API | Free |
| Keyword volume and related keywords | Bing Webmaster Tools API | Free |
| Technical audit of the exported site | `pnpm run seo:validate` | Free |
| Core Web Vitals and SEO scoring per deploy | Lighthouse CI in GitHub Actions | Free |

## Commands

```bash
pnpm run seo:gsc                              # last 28 days of Search Console data
pnpm run seo:gsc -- --days 90                 # longer window
pnpm run seo:bing                             # Bing queries, traffic, link counts
pnpm run seo:bing -- --sites                  # list verified Bing properties
pnpm run seo:bing -- --keyword "golden hour"  # keyword volume and related terms
pnpm run seo:validate                         # audit the out/ export
pnpm run seo:lighthouse                       # Lighthouse locally against out/
```

Output lands in `seo-data/`. The CSVs are committed deliberately: committing a
snapshot each month is what turns Search Console's rolling 16-month window into a
permanent trend you can diff.

---

## 1. Google Search Console

GSC's own UI only keeps 16 months and will not let you diff easily. The API gives
you the same numbers as a file you can keep forever.

Auth uses a **service account**, so there is no browser OAuth dance and the scripts
can run unattended in CI.

### One-time setup

1. **Verify the property** at [search.google.com/search-console](https://search.google.com/search-console)
   if you have not already. A *domain* property (`sc-domain:solora.app`) is better than
   a URL-prefix one — it covers every subdomain and both protocols.

2. **Create a Google Cloud project** at [console.cloud.google.com](https://console.cloud.google.com/projectcreate).
   Any name. This is free; the Search Console API has no billing component.

3. **Enable the Search Console API**: [console.cloud.google.com/apis/library/searchconsole.googleapis.com](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com)
   → Enable.

4. **Create a service account**: APIs & Services → Credentials → Create credentials →
   Service account. Name it something like `solora-seo-reader`. Skip the optional
   role and access steps — it needs no project-level IAM role at all.

5. **Download a JSON key**: open the new service account → Keys → Add key →
   Create new key → JSON. Save it **outside the repo** (for example
   `~/.config/solora/gsc-service-account.json`). Treat it like a password.

6. **Grant it access to the property.** This is the step people miss. Copy the
   service account's email (it looks like
   `solora-seo-reader@your-project.iam.gserviceaccount.com`), then in Search Console
   go to Settings → Users and permissions → Add user, paste that email, and give it
   **Full** or **Restricted** permission. The API returns a 403 until you do this.

7. **Fill in `.env.local`**:

   ```bash
   cp .env.example .env.local
   ```

   Set `GSC_PROPERTY` and `GSC_SERVICE_ACCOUNT_FILE`, then:

   ```bash
   pnpm run seo:gsc
   ```

### Notes

- Search Console data lags about two to three days. The script defaults to a window
  ending three days back and requests `dataState: "final"`, so numbers do not shift
  under you between runs. Override with `--lag`.
- The API caps at 25,000 rows per request; the script paginates past that.
- Queries below Google's privacy threshold are withheld. Your query-level clicks
  will not sum exactly to your site total. That is expected, not a bug.

## 2. Bing Webmaster Tools

Worth having for two things Google will not give you free: **backlink detail**
(including links to pages you do not own) and **keyword volume**.

### One-time setup

1. Sign in at [bing.com/webmasters](https://www.bing.com/webmasters). You can import
   the property straight from Search Console, which skips re-verification.
2. Settings (top right) → **API Access** → **API Key** → accept the terms →
   **Generate API Key**. One key per user, reused across all your verified sites.
3. Put it in `.env.local` as `BING_WEBMASTER_API_KEY`.
4. Confirm the property string Bing expects:

   ```bash
   pnpm run seo:bing -- --sites
   ```

   Copy the URL it prints into `BING_SITE_URL` verbatim — trailing slash included.

5. ```bash
   pnpm run seo:bing
   ```

### Notes

- Bing's API is free and unmetered, but it is also less well documented than
  Google's and Microsoft has renamed methods before. Every call goes through one
  `callBing(method, params)` helper in `scripts/seo-data/bing-fetch.mjs`, so if a
  method name changes it is a one-line fix.
- Keyword lookups (`--keyword`) write to `seo-data/bing/keywords/`, which is
  gitignored as scratch output. They use `GetKeywordStats` and `GetRelatedKeywords`;
  if either is unavailable for your market the script records the error alongside
  whatever did work rather than failing the whole run.
- Bing's traffic numbers are much smaller than Google's. Use it for backlinks and
  keyword volume, not as a second opinion on your traffic.

## 3. Lighthouse CI

`.lighthouserc.json` serves the `out/` export on port 4321 and audits six
representative pages: the homepage, the blog index, the eclipse hub, two feature
pages, and the Spanish homepage.

It runs automatically in `.github/workflows/deploy.yml` after `seo:validate`, on
every push to `main` and every pull request. Reports upload to Lighthouse's
temporary public storage and as a workflow artifact; the run links to both.

### Measured baseline, November 11 2026

Taken locally against the current `out/` export, desktop preset:

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 100 | 95 | 100 | 100 |
| `/blog/total-solar-eclipse-august-2026/` | 100 | 92 | 100 | 100 |

Assertions are set at that baseline, so the build is green today and any regression
fails. They are deliberately asymmetric:

- **SEO 100, best practices 100, accessibility 92+ fail the build.** These are
  measured as already passing, and they are things you control absolutely.
- **Performance and the Core Web Vitals thresholds warn only.** Local runs score 100,
  but shared CI runners are noisy, and failing deploys on runner variance teaches you
  to ignore the check.

### Known accessibility gaps

The 92 is not runner noise — there are three real issues, all worth fixing. Raise the
accessibility assertion to `1` once they are:

1. **`text-white/40` on a black background** scores 3.65:1 where WCAG AA needs 4.5:1.
   Affects four elements on the eclipse hub and three on the homepage. `text-white/60`
   clears it.
2. **The primary App Store CTA** is white text on `#E6786E`, which is 2.88:1 — the worst
   offender, and it is the brand colour, so it needs a decision rather than a tweak:
   darken the button background, or switch the label to a dark foreground.
3. **`role="tablist"` containing bare `<button>` children** on the eclipse hub's region
   selector. ARIA requires each child to carry `role="tab"`.

`canonical` and `is-crawlable` are skipped, because the pages are served from
localhost while their canonicals point at `https://www.solora.app`, which Lighthouse
would otherwise flag on every run. `seo:validate` already checks canonicals properly
against the real export.

To tighten thresholds later, raise the `warn` entries to `error` in
`.lighthouserc.json` once the accessibility gaps above are closed.

## What this stack still cannot do

Be clear-eyed about the gap, so you know when paying would actually buy something:

- **Competitor organic traffic and keyword overlap.** There is no free source. This
  is the one thing worth money, and OpenSEO self-hosted plus a $50 DataForSEO
  top-up is a far better deal than a $100/month subscription if you decide you need it.
- **Keyword difficulty scores.** Bing gives volume, not difficulty. Judge difficulty
  by looking at who currently ranks.
- **Historical SERP positions before you started collecting.** Which is the argument
  for committing snapshots starting now.
