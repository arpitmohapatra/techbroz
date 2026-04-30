# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Vite + React 19 + TypeScript** — `src/main.tsx` entry
- **Tailwind CSS v3** — utility-first styling, custom design tokens in `tailwind.config.js`
- **React Router v7** — client-side routing, all routes defined in `src/App.tsx`
- **EmailJS (`@emailjs/browser`)** — contact form email delivery, credentials via `.env`
- **Lucide React** — icon library

## Commands

```bash
npm run dev       # dev server at localhost:5173
npm run build     # tsc check + Vite production build → dist/
npm run preview   # serve dist/ locally
npx tsc --noEmit  # type-check only (no build)
```

## Architecture

```
src/
  App.tsx           # BrowserRouter + route definitions + layout shell
  pages/            # One file per route (Home, Services, About, Contact)
  components/       # Navbar (fixed, scroll-aware), Footer
  index.css         # Tailwind directives + reusable component classes
```

**Design system** lives in `index.css` (`@layer components`). Reusable classes: `.btn-primary`, `.btn-outline`, `.card`, `.section-title`, `.section-subtitle`. Add new shared styles there — don't inline one-off variants that repeat.

**Color tokens** are in `tailwind.config.js` under `brand` (blue scale) and `accent` (cyan `#06b6d4`). Always use these instead of raw Tailwind color classes to maintain brand consistency.

**Navbar** is transparent over hero sections and switches to white on scroll. Works by reading `window.scrollY` in a `useEffect`. Hero sections must be full-viewport (`min-h-screen`) and use dark gradient backgrounds for contrast.

**Contact form** (`src/pages/Contact.tsx`) uses `emailjs.sendForm()`. Form field `name` attributes map directly to EmailJS template variables: `from_name`, `from_email`, `company`, `service`, `message`.

## EmailJS Setup

1. Create account at [emailjs.com](https://www.emailjs.com)
2. Add **Email Service** → connect Gmail (knkotha.ind@gmail.com)
3. Create **Email Template** — use these variables: `{{from_name}}`, `{{from_email}}`, `{{company}}`, `{{service}}`, `{{message}}`
4. Copy Service ID, Template ID, and Public Key
5. Create `.env` (copy from `.env.example`) and paste the three values:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```
6. Free tier: 200 emails/month

## Deployment (Netlify — recommended)

```bash
npm run build
# drag dist/ to netlify.com/drop, or connect GitHub repo
```

Set the three `VITE_EMAILJS_*` env vars in Netlify → Site Settings → Environment Variables. Domain: `techbroz.ca`.

## Content to Update Before Launch

- Phone number in `Footer.tsx` and `Contact.tsx` (currently placeholder `+1 (000) 000-0000`)
- LinkedIn/Twitter/GitHub URLs in `Footer.tsx`
- City/province in `Contact.tsx` MapPin section
- Stats in `Home.tsx` (client retention %, projects delivered, years experience)
