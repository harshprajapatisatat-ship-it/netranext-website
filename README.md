# NetraNext — Landing Page (Production)

Marketing site for **NetraNext**, a smart attendance & travel tracking platform for field teams, synced with ERPNext HRMS. Next.js (App Router) site. Markup, CSS and behaviour are carried over unchanged from the original static page.

## Files

| File | Purpose |
|---|---|
| `src/app/page.js`, `layout.js` | Page + SEO metadata / JSON-LD |
| `src/app/globals.css` | All styles (unchanged) |
| `src/components/` | Page markup and interaction script (unchanged) |
| `src/config.js` | **The one file to edit** — endpoints, product links, analytics IDs |
| `public/robots.txt`, `public/sitemap.xml` | SEO |
| `.gitignore` | Excludes ZCode deploy internals |

## Configuration (`src/config.js`)

- `siteUrl` — canonical production origin (update canonical tag, OG url, sitemap together).
- `links` — existing product routes (login, register, privacy, terms, delete-account).
- `demoForm.endpoint` — **empty by default; no backend is connected.** See below.
- `analytics.ga4MeasurementId` / `gtmContainerId` — GA4/GTM scripts load only when an ID is set. No fake IDs shipped.
- Google Search Console: paste its meta-verification tag into `<head>` of `index.html` when the token is available.

## Demo form — backend still required ⚠️

The form currently **does not submit anywhere** and says so honestly. To enable it:

1. Create a server-side endpoint (recommended: a Frappe Web Form or whitelisted API method on your ERPNext instance) that:
   - accepts `POST` JSON: `{name, email, company, phone, size, industry, message, erpnext}`
   - **validates server-side** (email, phone, lengths) and runs spam checks: hidden `website` field must be absent/empty; reject submissions < 2s after page load
   - stores the lead (e.g. ERPNext **Lead** doctype) and responds `2xx` on success
2. Set `demoForm.endpoint` in `src/config.js`.

Client-side already implemented: required-field + email/phone validation, inline error messages, honeypot, timing trap, duplicate-submit lock, loading state, error state preserving entered data, success only after backend confirms.

## Run

```
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Deploy on Vercel (zero config) or any Node host.

## Go-live checklist

- [ ] Confirm production domain → update `siteUrl` in `src/config.js`, `<link rel=canonical>`, OG `og:url`/`og:image`, JSON-LD URLs, `sitemap.xml`, `robots.txt`
- [ ] Create `og-image.png` (1200×630) and host it at the domain root
- [ ] Implement & connect the demo-request endpoint (above), then set `demoForm.endpoint`
- [ ] Add GA4 / GTM IDs in `src/config.js` (optional)
- [ ] Add Search Console verification meta tag (optional)
- [ ] Publish real Privacy Policy, Terms, Delete-Account pages at the routes in `src/config.js` (placeholder legal content is **not** included — write actual policies covering face recognition & location tracking before go-live)
- [ ] Submit `sitemap.xml` in Search Console
- [ ] Final smoke test on production URL (form, filters, mobile nav)
