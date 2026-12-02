# Luxe AI marketing website

The public Anasatech website introduces Luxe AI, Luxe HR, multiple companies and branches, and customer ordering. AI feature availability copy remains unchanged.

## Run and verify

Requires Node.js 22.13 or newer and npm. Copy `.env.example` to `.env.local`, supply server-only SMTP credentials, then run:

```sh
npm ci
npm run dev
```

Before releasing:

```sh
npm run lint
npm run type-check
npm test
npm audit
npm run build
npm start
```

`npm run check` combines lint, type checks, tests and build. The production build generates the sitemap, robots file and social sharing image.

## Environment and deployment

`NEXT_PUBLIC_*` settings are embedded at build time. Set them in the deployment environment before building; changing them requires a rebuild. Production builds reject unsafe public URL overrides (including HTTP and localhost) and use the documented HTTPS defaults instead. Development may use local app URLs. Set `NEXT_PUBLIC_SITE_URL` to the canonical public website origin.

Deploy through GitHub. Include the homepage sections and `public/hr.png` in the release commit. No database migration is needed. Do not copy `.env` into Git. The repository's existing legal policies name **Kintari Technologies Limited, trading as Anasatech**; the footer uses the Anasatech brand without claiming a different registered entity.

## Contact form

Set `MAIL_USER` and `MAIL_PASSWORD` on the server. `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` configure the provider; defaults are Gmail SMTP over STARTTLS on port 587. The authenticated account is also the sender. `CONTACT_TO` optionally changes the recipient. The visitor's address is used only as Reply-To. SMTP connections time out and delivery errors do not expose credentials or personal data.

The endpoint validates JSON, field types, email addresses and lengths, limits request bodies to 16 KiB, escapes email HTML and includes a plain-text body. It rejects browser cross-origin submissions and acknowledges honeypots without sending email. Invalid input returns 400, rate limits return 429 with Retry-After, and delivery failures return 503. A success means the SMTP server accepted the message; it does not prove inbox delivery.

Rate limits are **process-local**: five attempts per client per ten minutes and thirty total per hour, including failed attempts. The bounded limiter forgets client keys when the window expires. Behind Railway, the rightmost `X-Forwarded-For` address is used; unknown clients share a conservative bucket. Ensure the edge overwrites/appends proxy headers. For multiple replicas, also enforce a shared rate limit at the edge or replace the limiter with a shared store. The limiter is not a durable delivery queue or a distributed quota.

Tests inject a mail sender and do not send real emails. To verify credentials without sending a message, call Nodemailer's `verify()` using `mailConfig()` in `src/lib/contact/mail.ts`. A real delivery smoke test must be explicitly authorized and then confirmed in the recipient's inbox.

## Analytics and privacy

Optional Google Analytics is disabled until a visitor explicitly accepts. Accept/reject preferences are stored locally, can be changed through **Privacy choices** in the footer and synchronize across open tabs. Rejecting disables collection and removes marketing analytics cookies. The site remains usable without analytics; malformed/missing measurement IDs disable the integration entirely. Browser QA must intercept Google requests so test visits do not pollute real analytics.

## Accessibility and resilience

The mobile navigation and product modal support Escape, focus trapping and focus restoration. Important content and product screenshots remain visible without JavaScript. The contact section then provides an email alternative. Images that fail to load show meaningful fallback text. The FAQ uses native keyboard-accessible disclosure controls.
