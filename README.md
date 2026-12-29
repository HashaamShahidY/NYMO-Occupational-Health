# NYMO Occupational Health website

Marketing site for `nymooccupationalhealth.co.uk`, built in **Next.js** (App Router, TypeScript)
on the shared NYMO design system (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

```
app/              routes: home, product pages ([slug]), pricing, book-a-demo, legal, 404, sitemap, robots
components/core/  shared NYMO components (header, footer, sections, icons, behaviour runner)
components/site/  this site's interactive product screens
lib/core/         shared behaviour (plain JS, re-initialised on each page view)
lib/site/         content and page data, site-specific behaviour, metadata helper
styles/           theme tokens, core library, premium layer, site styles
public/           logo, photos (credits in images/CREDITS.md), company logos
```

## Develop

Node 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is prerendered as static HTML)
npm run start      # serve the production build
npm run check:words # after a build: tests the wording rules below on every page
```

## Phone and email checks on the demo form

- **Format** (always on): UK numbers only, premium and 084/087/070 numbers refused, email format,
  a domain that can receive email, and "Did you mean gmail.com?". Rules: `lib/core/contact.ts`.
- **Codes** (a second step after the four fields): text, WhatsApp or phone call, and email. On
  Vercel they are off until these are set in Settings > Environment Variables, then redeploy:

| Variable | Value |
|---|---|
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` | from the Twilio console |
| `TWILIO_VERIFY_SERVICE_SID` | the Verify service (starts `VA`) |
| `NYMO_VERIFY_CHANNELS` | any of `sms,whatsapp,call,email` (default `sms,call`) |
| `NYMO_ENQUIRY_URL` | the Make webhook that fills the Nymo Sales Database sheet. Secret: see below |

`whatsapp` needs an approved WhatsApp business sender on the Verify service; `email` needs a
SendGrid account linked to it. In Twilio, allow the United Kingdom only and keep Fraud Guard on.
In WordPress the theme emails codes itself; Twilio goes in Settings > NYMO verification.

**Sales sheet.** Each finished enquiry is a form-encoded POST with `name`, `email`, `phone`,
`businessName`, `notes` and `leadSource` (always `Nymo Occupational Health`), the names NYMO's other sites use.
Anyone with the webhook address can write to the sheet and this repository is public, so never
commit it: set it in Vercel, and in `.env.webhook.local` (`NYMO_ENQUIRY_URL=...`, ignored by git) for
the WordPress build. In WordPress it can be changed in Settings > General.

The server checks everything again (`app/api/`, or `wordpress/theme/verify.php`), and an enquiry
without valid codes is refused. `npm run build:wp` overwrites `.next`: run `npm run build` again
before `npm run start`.

## WordPress theme

The same site can be installed on a WordPress site as a theme (an exact copy; page text is
changed here, not in WordPress):

```
npm run build:wp -- --origin=https://nymooccupationalhealth.co.uk
```

This writes `dist/nymo-occupational-health-theme.zip`. In wp-admin: Appearance > Themes > Add New Theme > Upload
Theme, then Activate; Settings > Permalinks: Post name. Book a Demo enquiries are emailed
(Settings > General sets the address) and kept under Enquiries. The theme's PHP is in
`wordpress/theme/`; see its `readme.txt`. WordPress must sit at the root of the domain, and the
theme folder must stay named `nymo-occupational-health`.

## Deploying on Vercel

Import the repository in Vercel: it detects Next.js, so keep the default settings. Every push
to `main` deploys.

Copies served on `*.vercel.app` send `X-Robots-Tag: noindex` (set in `next.config.ts`) so the
staging site is not indexed; the real domain is unaffected. `/thank-you/` is always noindex and is
left out of the sitemap.

## Wording and screen rules (from the brief)

`npm run check:words` fails if a page breaks one of these:

- A manager or employer is never shown a diagnosis, notes or test results. They see dates, status, agreed outcomes and agreed reports.
- Checks come after a job offer: "pre-placement" or "post-offer", never "pre-employment" and never choosing between applicants.
- "Employee", "worker" and "manager". No wording that suggests catching people out or hurrying them back.
- "Occupational health software" or "OH software", never "health and safety software".
- SEQOHS accredits services, not software: it is explained, never claimed.
- The AI drafts, the clinician decides. NYMO supplies software only and does not assess employees or advise employers.

## Photos

Saved at `public/images/<name>-<width>.webp` and `.avif`, `hero-warehouse` (3:2) at 800, 1200, 1600 and 2000px
wide, the others (16:9) at 480, 800 and 1200px. Names, photographers and links: `public/images/CREDITS.md`. A photo with
any file missing is not shown, and the page still works.

## Still to confirm with NYMO (from the brief)

**Hold before publishing.** NYMO has no occupational health page yet, so most of this copy comes from the project
brief. The brief asks the product team to say, for each item, whether it exists, can be configured, or is planned. If
most are still planned, it suggests a shorter "register your interest" page, or a later launch.

Product
- Separate setups for each employer: forms, services, prices, contacts and reports.
- Employer portals, with each client kept separate and no access to clinical notes.
- Consent records, including holding a report until the employee has seen it.
- Management referral forms that carry the manager's questions through to the report.
- Pre-placement questionnaires with clinician triage.
- Health surveillance recall lists by client, site and risk.
- Fitness for work outcomes with renewal dates.
- Client activity reports with no personal health information.
- Invoicing from completed work against each contract.
- NYMO Workforce working with this product.

Compliance
- An occupational health physician to review the consent and report-sharing copy against GMC guidance.
- The pre-placement wording against EHRC guidance on section 60.
- The SEQOHS question, so it cannot be read as NYMO claiming accreditation.
- Exact wording for DTAC, DCB0129, DSP Toolkit, Cyber Essentials and penetration testing.
- Privacy policy, terms and cookie policy: written from what the site does, for NYMO and its legal adviser to approve.

Commercial and technical
- `nymooccupationalhealth.co.uk`: available and approved. It is long, so check it on a business card and over the phone.
- Prices (every plan says "Priced by quote"), logo and brand guidelines, contact email (`SITE.email`), company number,
  office address, real screenshots with made-up employees and companies.
- Both login addresses: `SITE.login`, and `SITE.employerLogin` (empty: "Employer log in" appears once it is set).
- How soon sales will call, for `/thank-you/`.
- `NYMO_ENQUIRY_URL` in Vercel: until it is set there, the form tells visitors their details were not
  sent and to call instead (a local copy still shows the thank-you page).

## Search settings (WordPress)

The WordPress pages are ready-made HTML, so `wordpress/theme/seo.php` writes Yoast SEO's settings into
them. Titles and descriptions start from `pageMeta()` in the pages and `lib/site/content.ts`;
keyphrases are in `wordpress/keyphrases.json`. After uploading a theme with new wording, press
"Update the search wording" in wp-admin. Anything changed in Yoast by hand is kept.
