# Antharagange Rural Hospital website

A responsive Next.js App Router website, built from the supplied desktop/mobile reference boards and local media collection. All assets required to run the site are included in `public/media/`.

Original input packs in `Media/`, design boards in `Visualization/`, and the original creation manual are preserved locally and excluded from Git. Generated audit reports, caches, dependencies and build output are also ignored. Keep `package-lock.json` committed so `npm ci` restores the recorded dependencies. The clickable inventory can be regenerated with `node scripts/inventory-clickables.cjs`; add `--verify` with the site running to validate it.

The current owner-supplied logo and favicon exports are in `public/media/support/brand/`; the browser ICO is `app/favicon.ico`. `node scripts/prepare-brand-assets.cjs` reproduces the icons and social-share image directly from the supplied PNG. Superseded branding, earlier board portraits and media handoff files are archived locally under `Media/Archived-Support-Handoff/`, outside the public site and Git. Temporary asset exports in `tmp/`, `temp/`, `artifacts/` and `output/` are ignored too.

## Run

Requires Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production build:

```sh
npm run build
npm start
```

Checks:

```sh
npm run typecheck
# With the site running on port 3000:
npm run check:routes
npm run test:seo
# Preview/development SEO checks, with the site running:
npm run check:seo
```

`TEST_BASE_URL` changes the route check destination. The dependency lockfile records the installed versions.

## Included

- Trustee and Advisory Board profiles from Team2.pdf, a campus doctor directory, three community programme pages and 15 individually generated funding programme pages.
- Desktop and mobile compositions, supplied local fonts, responsive `<picture>` sources, SVG icons, cutouts and chapter edges.
- Mobile navigation; commitment, service, journey, work and funding selectors; health-card flip/process; programme hotspots and accountability selector.
- All 15 original programme DOCX downloads. PDFs were not supplied and are not simulated.
- Programme-aware contact flow with review, draft download and Google Sheets submission.
- Donation callback forms on funding cards and programme pages, with server-side validation and a confirmation after acceptance.
- Careers with current openings and a CV application form, plus a hospital progress page and homepage preview.

## Content and launch status

The owner approved production indexing on `https://www.antharagangaruralhospital.com`. The tracked release settings in `content/seo-release.mjs` enable 23 reviewed public routes only on a trusted production deployment. Vercel production and preview environments are detected separately. Other hosts require `DEPLOYMENT_ENVIRONMENT=production` at both build and runtime. Local development and previews remain non-indexable. This code change does not itself deploy the website or submit it to search engines.

Contact enquiries, donation callbacks and career applications share one Apps Script web app. It records each form in its own tab and saves career CVs in a private Google Drive folder. Follow the [Google Sheets setup steps](docs/contact-google-sheets.md) to set `GOOGLE_SHEETS_WEB_APP_URL`.

In development, donation callbacks and career applications save sample submissions in the ignored `.cache/donation-requests/` and `.cache/career-applications/` directories. Use sample details and a test PDF in local development.

Update `content/hospital-progress.ts` with the verified current phase, milestones, future projects and campus photo metadata. Place the corresponding photos in `public/media/`.

Add verified doctor profiles to `content/doctors.ts`. Urgent funding badges follow the `urgent` flag in `content/programmes.ts`; confirm the flag and estimated goal with the hospital before launch.

The owner supplied the public phone, email and regional address; these are maintained in `content/hospital.ts`. Board names and membership follow Team2.pdf in `content/boards.ts`. Current service availability, hours, street-level directions and final health-card terms remain unconfirmed. The original proposals supply planning budgets, not live funding balances. Image provenance remains recorded in `content/media-manifest.json`; public illustrative-image notices have been removed at the owner's request. The existing draft privacy and website-information pages remain noindex and are excluded from the sitemap.

See [SEO implementation and launch checks](docs/seo-implementation.md) for the audit mapping, production verification commands, optional overrides and remaining deployment/account actions.

See [assumptions](docs/assumptions.md), [reference index](docs/reference-index.md), [page plan](docs/page-plan.md), [interactions](docs/interactions.md) and [visual review](docs/visual-review.md).
