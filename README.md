# Phanda Website

Marketing + legal website for the [Phanda](https://github.com/Myaluza/PeakDrive)
app, served at **https://phandadrive.co.za**.

The Phanda app hardcodes these URLs (see `PeakDrive/constants/config.ts`), so the
routes below must keep working:

| Route             | Purpose                                                                     |
| ----------------- | --------------------------------------------------------------------------- |
| `/`               | Landing page                                                                |
| `/privacy`        | Privacy Policy — Play Store requirement, linked from the app's About screen |
| `/terms`          | Terms of Service — linked from the app's About screen                       |
| `/delete-account` | Account & data deletion — Google Play data-deletion URL                     |
| `/support`        | FAQ + email support                                                         |

## Stack

- **Vite + React + TypeScript**
- **[vite-react-ssg](https://github.com/Daydreamer-riri/vite-react-ssg)** — statically
  pre-renders each route to its own HTML file (`dirStyle: 'flat'` → `/privacy` →
  `dist/privacy.html`, `/404` → `dist/404.html`). Real files mean deep links resolve
  directly on the server (no SPA redirect hack) and are crawlable.
- **React Router 7** — vite-react-ssg 0.9.3 only supports v6, so
  `patches/vite-react-ssg+0.9.3.patch` (applied by `patch-package` on `postinstall`)
  points its static render at v7's main entry instead of the removed
  `react-router-dom/server.js`. The `overrides` entry in `package.json` silences its v6
  peer range. If you upgrade vite-react-ssg, check whether it supports v7 natively and
  drop the patch; `npm install` fails loudly if the patch no longer applies.
- Hand-written CSS design system mirroring the app's tokens (`src/styles/theme.css`).
- Hosted on **Cyber Circuit**. `.github/workflows/deploy.yml` uploads every push to `main`.

## Develop

```bash
npm install
npm run dev           # http://localhost:5173
npm run typecheck     # tsc --noEmit
npm run lint          # eslint
npm run format:check  # prettier --check  (CI fails on this)
npm run format        # prettier --write
npm run build         # static site -> dist/
npm run check:pages   # looks over the built pages: text, links, files
npm test              # opens the built pages in a pretend browser and uses them
npm run preview       # preview the built site
```

CI (`.github/workflows/ci.yml`) runs `format:check`, `lint`, `typecheck`,
`build`, `check:pages` and `test` on every push and PR to `main`. The deploy
workflow (`.github/workflows/deploy.yml`) runs the same six steps itself before
it uploads anything, so a commit that fails any of them does not ship. Running
those six locally, in that order, is the same gate.

The tests (`test/`) open each finished page the way a visitor's browser does:
the built HTML first, then the site's own code takes it over. They fail on any
error the browser would log, so also when the code draws something other than
what was built. A new page is tested as soon as it's in `routes.tsx`.

## Project layout

```
src/
  main.tsx            vite-react-ssg entry
  routes.tsx          route table (Layout + pages)
  analytics.ts        GA4 gtag wrapper; no-op unless VITE_GA4_MEASUREMENT_ID is set
  components/         Layout, Header, Footer, Brand, Seo, JsonLd, Phone,
                      DownloadBadge, FaqAccordion, LegalPage
  pages/             Home, Privacy, Terms, DeleteAccount, Support, NotFound (/404)
  data/
    site.ts           site-wide constants (edit placeholders here)
    faqs.ts           FAQs, copied verbatim from the app — do not edit here
  styles/            theme.css (tokens), global.css, home.css, legal.css
public/              robots.txt, sitemap.xml, favicon.svg, og-image.png,
                     .htaccess (clean URLs, /download, headers)
scripts/             check-pages.mjs (looks over the built pages),
                     backup/ (what backup.yml does in Google Drive, and its key)
.github/workflows/   ci.yml (quality gate on PRs), deploy.yml (upload from main),
                     backup.yml (the app's database, twice a day)
```

Every download link goes through `DownloadBadge` (or, for the footer's text
link, uses `site.downloadPath` with the same `click_get_app` event). Don't
hand-roll one — the header and footer both used to, and the footer's was
silently untracked.

## Releasing the app

The app is released on **Google Play only** (no APK since 9 December 2026);
the app repo's `docs/RELEASING.md` has the build and upload steps. A new
version needs no change here.

**Downloads are open** (since Phanda went live on Google Play, 12 December
2026). `downloadsOpen` is true in `src/data/site.ts`, and `/download` in
`public/.htaccess` redirects to the Play listing. To close them again, set it to
false (buttons say "Coming soon") and point `/download` back at the home page.
The old GitHub releases stay up, because phones still on an old APK read them.

## Unconfirmed values

`src/data/site.ts` is the single source of truth for site-wide constants, and a
few of its values are still assumptions. Each is marked `PLACEHOLDER` at its
definition — that marker is the live record; this list is only a summary.

| Value                 | Why it's unconfirmed                                                                           |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `lastUpdated`         | Bumped by hand; nothing enforces it when legal copy changes.                                   |
| `public/og-image.png` | Social card. No e-hailing company is named on it or anywhere on the site (decided 2026-11-11). |

**Brand colour is genuinely undecided.** The site uses Electric Indigo `#6366F1`,
the accent documented in the app's `constants/theme.ts`, but the app's own splash
and login screens use a cyan/teal wordmark. The app is inconsistent with itself,
so this is a decision to make, not a bug to fix — the site follows whatever the
app settles on.

### 🧑‍⚖️ Legal review (important)

The Privacy Policy, Terms and Deletion pages were drafted from the app's **actual**
data practices (Supabase, Google/AdMob/Firebase, Expo, Sentry, POPIA), but they are a
**template, not legal advice**. Have a qualified attorney review them for POPIA
compliance before relying on them.

> Earlier revisions of this file described a review banner on each page and a
> `reviewBanner={false}` prop to remove it. There is no such prop on `LegalPage`
> and no banner in `src/` — the instruction was dead. If the banner was removed
> before the legal review happened, that review is still outstanding.

**Section numbers are not stable.** Headings in `Privacy.tsx` and `Terms.tsx`
carry hardcoded numbers in both the heading text and the `toc` array, so
inserting a clause renumbers everything after it. This has already broken one
external cross-reference: the app's `docs/play-store-submission.md` pointed at
Privacy "§7" for Location, which became §8 when an Analytics section was
inserted. **Cross-reference legal sections by their `id`** (`#location`,
`#analytics`), never by number.

## Analytics (GA4)

Analytics is **off until you set a measurement id** (`.env.example` → `VITE_GA4_MEASUREMENT_ID`,
inlined at build time). When set, `src/analytics.ts` loads gtag.js, sends one `page_view`
per client-side route change, and fires a `click_get_app` event on the download buttons.
Until then, count downloads from the GitHub release asset's download count.

To enable on the live site: in this GitHub repo, **Settings → Secrets and variables →
Actions → Variables**, add `VITE_GA4_MEASUREMENT_ID = G-XXXXXXXXXX`, then re-run the
Deploy workflow (it is inlined at build time). (It's not a secret — a GA4 id is public in the page.)

> **POPIA:** enabling GA4 loads Google's tag and sets analytics cookies. Disclose it in the
> Privacy Policy and add a consent gate before turning it on. This reverses the font
> self-hosting privacy win, so it's a deliberate opt-in, not on by default.

## Deploy

`phandadrive.co.za` is registered and hosted with Cyber Circuit (LiteSpeed, and the plan
has no SSH). Every push to `main` runs the quality gate, builds and uploads `dist`
through cPanel's upload API. Run the **Deploy** workflow by hand to redeploy.

The upload needs two repo secrets: `CPANEL_USERNAME` (Current User in cPanel) and
`CPANEL_TOKEN` (from **Manage API Tokens**). Files are only added or replaced, so old
hashed assets stay on the server until someone clears them.

### The domain

If the address changes, update `domain`/`url` in `src/data/site.ts`,
`public/robots.txt`, `public/sitemap.xml`, the app's `constants/config.ts` and the
backend's bot descriptions.

## Database backup

`.github/workflows/backup.yml` backs up the app's database twice a day and stores it in
Google Drive. It's in this repo because GitHub runs a public repo's jobs for free. Don't
move the backups to the website's hosting: Cyber Circuit's terms forbid storing them there.

- **A folder for each backup,** named after its time in UTC, such as `2026-12-27T0137`. They
  are in "Phanda automatic backups", in the Drive of the account that owns Phanda, and are
  deleted after 60 days. You can move or rename that folder, but don't delete it.
- **Encrypted.** Only the holder of the private key can open one. How to restore:
  `supabase/BACKUP-RESTORE.md` in the app's repo.
- **The log is public.** No step may print a row, the connection string or a key.
- **It needs five secrets** in the environment `backup`, which only gives them to `main`.
  `scripts/set-db-secret.sh` in the app's repo sets `SUPABASE_DB_URL`, and
  `node scripts/backup/set-drive-key.mjs` here sets the four that start with `DRIVE_`.
- **If it stops,** GitHub emails about a failed run, and the backend's alarm (Sentry) emails
  after a day and a half without a backup. GitHub pauses scheduled jobs in a repo without a
  commit for 60 days: Actions → Database backup → Enable workflow.
- **If you ever stop it for good,** delete "Phanda automatic backups" within 30 days. The
  Privacy policy promises that no backup gets older than 90 days.
