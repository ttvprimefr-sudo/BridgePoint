# BridgePoint Business Solutions — Website

Marketing website for BridgePoint Business Solutions (finance, collections,
and virtual business support for U.S. companies). Static HTML/CSS/JS —
no build step, no dependencies, no framework.

## Structure

```
.
├── index.html          Home
├── services.html        Services
├── about.html            About / Founder / Team
├── pricing.html          Pricing
├── contact.html          Contact form
├── styles.css            Shared stylesheet (design tokens + all component styles)
├── script.js              Shared JS (mobile menu, scroll-reveal, form validation)
└── assets/
    └── ed-doherty.jpg    Founder photo
```

Each page shares the same `<head>`, navbar, and footer markup, and all
five pages link to the same `styles.css` / `script.js`, so there is only
one place to edit shared styles or behavior.

## Running locally

No build tools required. Either:

- Double-click `index.html` to open it directly in a browser, or
- Serve it locally so relative links behave exactly like production:

  ```bash
  python3 -m http.server 8000
  # then open http://localhost:8000
  ```

## Deploying

This is a static site, so it can be deployed anywhere that serves static
files: GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3, etc.

**GitHub Pages (included workflow):**

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages** and set the source to
   **GitHub Actions**.
3. The included workflow at `.github/workflows/deploy.yml` will publish
   the site automatically on every push to `main`.

## Editing content

- **Copy / text:** edit directly in the relevant `.html` file.
- **Colors / fonts / spacing:** edit the CSS custom properties at the top
  of `styles.css` (`:root { --navy-deep: ...; --gold: ...; }`) and the
  component rules below them.
- **Founder / team photos:** replace `assets/ed-doherty.jpg` (keep the
  same filename, or update the `src` attributes in `about.html`).
- **Real phone number:** search for `+1 XXX XXX XXXX` across the HTML
  files and replace with the real number — consider also wrapping it in
  a `tel:` link the same way the email address is wrapped in a `mailto:`
  link.

## Notes

- No analytics, cookies, or third-party trackers are included.
- Google Fonts (Manrope, Inter) are loaded from `fonts.googleapis.com`;
  if you need a fully offline/self-hosted build, download those font
  files and update the `<link>` tags in each page's `<head>`.
- The contact form validates client-side only. It does not currently
  submit anywhere — wire up `#contact-form` in `script.js` to your
  form backend of choice (e.g. Formspree, Netlify Forms, a custom API).
