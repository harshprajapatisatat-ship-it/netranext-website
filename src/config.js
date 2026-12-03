/*
 * NetraNext — production configuration.
 * This is the ONLY file you need to edit to connect real services (Next.js build: src/config.js).
 * Nothing secret belongs here (or anywhere in this static site):
 * API keys / tokens must live server-side on the endpoint you configure.
 */
export const NETRANEXT_CONFIG = {

  // Canonical production origin (used by canonical link, sitemap, structured data).
  // Update if the production domain changes.
  siteUrl: 'https://netranext.com',

  // Existing product routes. Update only if the routes change.
  links: {
    // Same-origin paths: the site is served by Frappe at "/", next to /app, /login, /tenant-onboarding.
    login: '/login#login',
    register: '/tenant-onboarding',
    privacy: 'https://netranext.com/privacy-policy',
    terms: 'https://netranext.com/terms-conditions',
    deleteAccount: 'https://netranext.com/delete-account'
  },

  // ── Demo request form ────────────────────────────────────────────────
  // TODO (backend): NO endpoint is connected yet. To enable submissions:
  //   1. Create a server-side endpoint (recommended: a Frappe Web Form or a
  //      small Frappe whitelisted API method on your ERPNext instance) that:
  //        - accepts JSON POST {name, email, company, phone, size, industry, message}
  //        - validates all fields server-side + spam checks (honeypot field
  //          "website" must be empty; form must take >= minSubmitSeconds)
  //        - stores the lead (e.g. ERPNext Lead / CRM Note)
  //        - responds 2xx on success, non-2xx on failure
  //   2. Paste its URL below. Until then the form honestly reports that
  //      online submission is not yet available.
  demoForm: {
    endpoint: '/api/method/netranext.apis.v1.contact_us.submit_demo_request',  // creates a "Contact Us" doc. e.g. 'https://erp.example.com/api/method/netranext.leads.submit_demo_request'
    successMessage: "Thanks! We'll be in touch shortly to schedule your demo.",
    minSubmitSeconds: 2,     // anti-spam: reject submissions faster than this
    maxMessageLength: 2000
  },

  // ── Analytics (leave empty until IDs are provided) ───────────────────
  analytics: {
    ga4MeasurementId: '',    // e.g. 'G-XXXXXXXXXX'
    gtmContainerId: '',      // e.g. 'GTM-XXXXXXX'
    // Google Search Console: paste the CONTENT of a meta-verification tag
    // (just the token, not the whole tag).
    gscVerification: ''
  }
};
