# Joseph Alzieb - Portfolio Website

A modern, responsive portfolio website built with **Next.js 16**, **Tailwind CSS v4**, **Framer Motion**, and **next-intl** for internationalization.


---


## Getting Started

### Prerequisites

- **Node.js** 24.x
- **npm** >= 9

### Installation

```bash
# Clone the repository
git clone https://github.com/JosephAlzieb/Portfolio.git

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Build

```bash
# Create the production build
npm run build

# Start the built Next.js server locally
npm start
```

---

## Configuration

### Personal Data

Public profile information is centralized in `src/lib/data.ts`. Update this file to change:

- Name, title, freelance business name
- Social links (GitHub, LinkedIn, website)
- Skills and tech stack
- Projects list
- Certifications
- Navigation items

The About section text and its info cards (location, focus, studies, languages) are translated, so they live in `src/messages/*.json` under `about`.

Legal address details are supplied through environment variables, not this source file.

### Translations

Translation files are located in `src/messages/`:

- `en.json` - English translations
- `de.json` - German translations

Add or modify translations for all UI text here.

### Theme Colors

Theme colors are defined as CSS custom properties in `src/app/globals.css`:

```css
:root {
  --primary: #3b82f6;    /* Main accent color */
  --secondary: #8b5cf6;  /* Secondary accent */
  --accent: #06b6d4;     /* Tertiary accent */
}

[data-theme="dark"] {
  /* Dark mode overrides */
}
```

### Environment Variables

Create `.env.local` in the project root for local builds. Replace every `CHANGE_ME` value with your real settings; do not commit `.env.local` or real address values.

```dotenv
NEXT_PUBLIC_FORMSPREE_FORM_ID=CHANGE_ME
IMPRINT_STREET=CHANGE_ME
IMPRINT_POSTAL_CODE=CHANGE_ME
IMPRINT_CITY=CHANGE_ME
IMPRINT_EMAIL=
IMPRINT_PHONE=
```

| Variable | Required | Purpose |
|---|---:|---|
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Yes | Formspree form identifier used by the browser contact form. This is public and is included in client-side JavaScript; it is **not a secret**. If it is unset, the form stays disabled and sends no request. |
| `IMPRINT_STREET` | Yes | Street address shown in the legal notice and privacy policy. |
| `IMPRINT_POSTAL_CODE` | Yes | Postal code shown in the legal notice and privacy policy. |
| `IMPRINT_CITY` | Yes | City shown in the legal notice and privacy policy. |
| `IMPRINT_EMAIL` | No | Public contact email. Defaults to `personalInfo.email` in `src/lib/data.ts` when unset or blank. |
| `IMPRINT_PHONE` | No | Public phone number; the phone row is omitted when unset or blank. |

The legal pages are statically generated during `npm run build`, so all three required `IMPRINT_*` address values must be present in the build environment. They appear in the rendered public pages: environment variables keep them out of source control, but do not hide them from visitors. A missing or whitespace-only required value fails the build.

### Contact Form

The contact form sends to the identifier in `NEXT_PUBLIC_FORMSPREE_FORM_ID`; do not edit `src/components/Contact.tsx` to insert an endpoint.

1. Create a free account at [Formspree](https://formspree.io)
2. Create a new form
3. Set the form identifier in `.env.local` and in Vercel's environment settings.

The identifier is public by design. Never put private API keys or other secrets in a `NEXT_PUBLIC_*` variable.

### Deploy to Vercel

This portfolio advertises paid freelance services, so **use a Vercel Pro or Enterprise plan**. Vercel restricts its free Hobby plan to personal, non-commercial use; see its [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage). Vercel's published [Data Processing Addendum](https://vercel.com/legal/dpa) also specifies Pro and Enterprise plans.

1. Import the Git repository into a Vercel project.
2. Select Pro or Enterprise and set **Settings → Build and Deployment → Node.js Version** to 24.x (the `engines.node` field in `package.json` pins it as well).
3. In **Settings → Environment Variables**, set the three required address variables and `NEXT_PUBLIC_FORMSPREE_FORM_ID` for **Production** and **Preview**. Set `IMPRINT_EMAIL` and `IMPRINT_PHONE` if needed.
4. Deploy. Changes to environment variables require a new build/deployment because the legal pages are statically rendered and the public Formspree identifier is inlined during the build.
5. Before going live, replace every example value with accurate details and review the legal copy and Formspree's SCC/processing terms.

## Legal Pages

The German and English pages are available at `/de/impressum`, `/en/impressum`, `/de/datenschutz`, and `/en/datenschutz`. The legal copy is a practical template, not legal advice; review it for your actual hosting plan, Formspree settings, and business details before publishing.

## Tests and Lint

```bash
npm test
npm run lint
```
