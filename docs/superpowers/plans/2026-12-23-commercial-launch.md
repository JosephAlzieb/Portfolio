# Commercial Launch (Env, Impressum, Datenschutz, Freelance) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portfolio rechtssicher und kommerziell auf Vercel deploybar machen: Secrets/Konfig über Env-Variablen, Impressum + Datenschutzerklärung (DE/EN), Freelance-Hinweis auf „Software Solutions“, Sicherheitsupdates.

**Architecture:** Ein zentrales Modul `src/lib/env.ts` liest und validiert alle Env-Variablen (pure Funktionen, die ein `env`-Objekt bekommen → testbar). Rechtsseiten sind statische Routen unter `src/app/[locale]/(legal)/…`, gerendert zur Build-Zeit (SSG) – Env-Werte landen im HTML, aber nicht im Git-Repo. Navbar-Anker funktionieren auch von Unterseiten aus.

**Tech Stack:** Next.js 16.5.x (App Router, Turbopack), next-intl 4, React 19, Tailwind 4, Vitest (neu, nur für `env.ts`).

**Spec:** Diese Konversation (User-Anforderungen):
1. Alle geheimen/konfigurierbaren Parameter als Env-Variablen.
2. Impressum + Datenschutzerklärung.
3. Erwähnen, dass Joseph nebenberuflich Freelancer ist – in Hero-Badge, About-Text + Info-Karte, Services-Untertitel, Footer.
4. Gewerbe: „Software Solutions“, Kleinunternehmer § 19 UStG, Hosting: Vercel.
5. Aus dem Audit: `next` auf 16.5.3 + `npm audit fix`, README Node ≥ 20.9.
6. Vercel's current terms make Hobby personal/non-commercial only; use Pro or Enterprise for this commercial freelancer portfolio. The published DPA applies to Pro/Enterprise.
7. Provider transfer basis (checked against provider pages): Vercel Inc. is currently listed as active in the EU-U.S. DPF; Formspree, Inc. is listed inactive/withdrawn and says it relies on EU SCCs. Do not claim Formspree DPF certification.

## Global Constraints

- Gewerbe-/Anzeigename: `Software Solutions`. Im Impressum den bestätigten Namen `Joseph Alzieb – Software Solutions` verwenden; keine zusätzliche Rechtsform angeben, solange der User sie nicht bestätigt hat.
- Kleinunternehmer-Hinweis (DE): `Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.` (EN: `As a small business owner under § 19 UStG, no VAT is charged.`)
- Env-Variablen (exakte Namen):
  - `NEXT_PUBLIC_FORMSPREE_FORM_ID` – Pflicht für Kontaktformular (public form identifier)
  - `IMPRINT_STREET` – Pflicht
  - `IMPRINT_POSTAL_CODE` – Pflicht
  - `IMPRINT_CITY` – Pflicht
  - `IMPRINT_EMAIL` – optional, Fallback `personalInfo.email`
  - `IMPRINT_PHONE` – optional
- Keine echten Werte im Repo. Nur `.env.example` mit Platzhaltern wird committed (`.gitignore` braucht `!.env.example`).
- Fehlt eine Pflicht-Impressum-Variable → `next build` schlägt fehl (lieber kein Deploy als unvollständiges Impressum).
- Routen: `/{locale}/impressum` und `/{locale}/datenschutz` für `en` und `de`.
- Alle neuen UI-Texte in `src/messages/de.json` **und** `src/messages/en.json`.
- Kein neues Tracking/Cookies einführen.
- Vor Code: relevante Doku in `node_modules/next/dist/docs/` lesen (AGENTS.md), insb. `01-app/02-guides/environment-variables.md`.

## Review Focus

1. **Navbar auf Rechtsseiten:** Klick auf „Kontakt“ auf `/de/impressum` muss zu `/de#contact` führen, nicht ins Leere → Test in Task 4 Step 5.
2. **Sprachwechsel auf Rechtsseiten:** DE/EN-Toggle auf `/de/datenschutz` muss auf `/en/datenschutz` landen → Task 4 Step 5.
3. **Fehlende Formspree-ID:** Formular darf nicht an `https://formspree.io/f/undefined` posten; stattdessen Fehlerstatus → Unit-Test in Task 2.
4. **Leere/Whitespace-Env-Werte** (`IMPRINT_CITY=" "`) zählen als fehlend → Unit-Test in Task 2.
5. **Geheimnisse im Repo:** `git grep` nach dem zuvor fest codierten Formspree-Identifier und echten Adressdaten muss leer sein (außer Platzhaltern in `.env.example`) → Task 7 Step 5.

---

### Task 1: Sicherheitsupdates & Node-Version

**Files:**
- Modify: `package.json`, `package-lock.json`, `README.md`

- [x] **Step 1:** `npm install next@16.5.3 eslint-config-next@16.5.3` dann `npm audit fix` (ohne `--force`).
- [x] **Step 2:** `package.json` → `"engines": { "node": ">=20.9.0" }` ergänzen; README-Prerequisites auf `Node.js >= 20.9` ändern.
- [x] **Step 3: Verify** `npm audit --omit=dev` → keine `critical`/`high` mehr (falls Rest-Findings nur via `--force` lösbar: im Report dokumentieren, nicht forcen). `npm run build` → Erfolg.
- [x] **Step 4: Commit** `chore: bump next to 16.5.3, audit fix, require node 20.9`

---

### Task 2: Zentrales Env-Modul + Testsetup

**Files:**
- Create: `src/lib/env.ts`, `src/lib/env.server.ts`, `src/lib/env.test.ts`, `vitest.config.mts`, `.env.example`
- Modify: `package.json` (devDeps `vitest`, `server-only`, script `"test": "vitest run"`), `.gitignore` (`!.env.example`)

**Interfaces:**
- Produces:
  ```ts
  export type ImprintData = {
    street: string; postalCode: string; city: string;
    email: string; phone?: string;
  };
  export function readImprint(env: Record<string, string | undefined>, fallbackEmail: string): ImprintData; // throws Error listing missing var names
  export function formspreeEndpoint(formId: string | undefined): string | null; // trimmed id → `https://formspree.io/f/${id}`, sonst null
  ```
  - `src/lib/env.server.ts` exports `getImprint(): ImprintData`, imports `"server-only"`, and calls `readImprint(process.env, personalInfo.email)`.

- [x] **Step 1:** `sfw npm install -D --save-exact vitest@4.1.12 server-only@0.0.1`, Script `test` + `vitest.config.mts` (Alias `@` → `./src`; alias the marker to the package's `empty.js` export in Vitest only).
- [x] **Step 2: Failing tests** in `src/lib/env.test.ts`:
  - `readImprint` mit allen Pflichtwerten → Objekt mit getrimmten Werten, `email` = Fallback wenn `IMPRINT_EMAIL` fehlt, `phone` undefined wenn leer.
  - `readImprint({ IMPRINT_STREET: "A 1", IMPRINT_POSTAL_CODE: "40210", IMPRINT_CITY: "  " }, "x@y.de")` → throws, Message enthält `IMPRINT_CITY`.
  - `readImprint({}, …)` → Message enthält alle drei Pflichtnamen.
  - `formspreeEndpoint(" abc ")` → `"https://formspree.io/f/abc"`; `formspreeEndpoint(undefined)` und `formspreeEndpoint("")` → `null`.
- [x] **Step 3:** `npm test` → FAIL (Modul fehlt).
- [x] **Step 4:** `src/lib/env.ts` mit reinen, client-sicheren Funktionen implementieren; `getImprint` separat in `src/lib/env.server.ts` mit `import "server-only"` implementieren.
- [x] **Step 5:** `npm test` → PASS.
- [x] **Step 6:** `.env.example` mit allen sechs Variablen und Platzhaltern (`IMPRINT_STREET=Musterstraße 1` usw.), Kommentar je Variable. Keine echten Werte oder `.env.local` erfinden/anlegen; der User trägt echte Werte später lokal und in Vercel ein.
- [x] **Step 7: Commit** `feat: central env config with validation`

---

### Task 3: Kontaktformular über Env + Datenschutz-Hinweis

**Files:**
- Create: `src/lib/contact.ts`, `src/lib/contact.test.ts`
- Modify: `src/components/Contact.tsx`, `src/messages/de.json`, `src/messages/en.json`

**Interfaces:**
- Consumes: `formspreeEndpoint(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID)` (literal `process.env.NEXT_PUBLIC_…` schreiben – nur dann inlined Next.js den Wert).
- Produces: `sendContactForm(endpoint: string | null, data: FormData, fetcher?: typeof fetch): Promise<boolean>`; returns false without calling `fetch` when endpoint is null, for HTTP errors, or for network errors.

- [x] **Step 1: Failing tests** in `src/lib/contact.test.ts`: missing endpoint returns false and does not call injected fetcher; successful response makes a POST with the submitted `FormData` and `Accept: application/json` and returns true; non-OK response/network rejection returns false.
- [x] **Step 2:** `npm test` → FAIL because `src/lib/contact.ts` does not exist.
- [x] **Step 3:** Implement `sendContactForm` and integrate in Contact. Build endpoint with literal `process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID`; if null, log the variable name (not any value) and display the existing error state without a request.
- [x] **Step 4:** Under the submit button, render notice via `t.rich("privacy_notice", { link: (c) => <Link href="/datenschutz">{c}</Link> })` (Link from `@/i18n/routing`).
  - DE: `"Mit dem Absenden werden Ihre Angaben zur Bearbeitung Ihrer Anfrage über den Dienst Formspree verarbeitet. Details in der <link>Datenschutzerklärung</link>."`
  - EN: `"By submitting, your data will be processed via Formspree to handle your request. See the <link>privacy policy</link>."`
- [x] **Step 5: Verify** `npm test` passes; browser with no public Formspree ID shows existing error state and makes no request. Do not send real contact data.
- [x] **Step 6: Commit** `feat: formspree id via env, privacy notice on contact form`

---

### Task 4: Rechtsseiten-Infrastruktur, Navbar & Footer

**Files:**
- Create: `src/components/LegalPageLayout.tsx` (Server-Komponente: Überschrift, Prose-Container `max-w-3xl mx-auto pt-28 pb-20 px-4`, rendert `<Footer />` darunter)
- Modify: `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/messages/*.json`

**Interfaces:**
- Produces: `LegalPageLayout({ title: string, children: React.ReactNode })`
- Produces: Message-Keys `footer.imprint`, `footer.privacy`, `legal.backHome`.

- [x] **Step 1: Navbar** – `usePathname()` aus `@/i18n/routing`; `isHome = pathname === "/"`. Nav-Items und Logo: auf Home wie bisher `#id`; sonst `<Link href={`/${item.href}`}>` aus `@/i18n/routing` (ergibt `/{locale}/#id`). Scroll-Spy nur auf Home aktiv.
- [x] **Step 2: Footer** – unter Copyright Zeile mit `<Link href="/impressum">` und `<Link href="/datenschutz">` (Texte `footer.imprint` = „Impressum“/„Legal Notice“, `footer.privacy` = „Datenschutz“/„Privacy Policy“).
- [x] **Step 3:** `LegalPageLayout` bauen (Stil: bestehende Farben `text-foreground`, `text-muted`, `border-card-border`; Zurück-Link `legal.backHome`).
- [x] **Step 4:** Verify home-page Footer labels and localized `href`s in the browser; cross-route behavior is checked after Task 5 creates the legal pages.
- [x] **Step 5: Cross-route Verify (Task 5 release gate)** im Browser (Skill `playwright-cli`): `/de/impressum` → Klick „Kontakt“ landet auf `/de` und scrollt zu `#contact`; Sprachtoggle auf `/de/datenschutz` → `/en/datenschutz`; Footer-Links öffnen beide Seiten.
- [ ] **Step 6: Commit** `feat: legal page layout, footer legal links, navbar works on subpages`

---

### Task 5: Impressum & Datenschutzerklärung

**Files:**
- Create: `src/app/[locale]/impressum/page.tsx`, `src/app/[locale]/datenschutz/page.tsx`, `src/content/legal/ImprintContent.tsx`, `src/content/legal/privacy-de.tsx`, `src/content/legal/privacy-en.tsx`, `src/content/legal/legal-content.test.ts`
- Modify: `src/messages/*.json` (Key-Gruppe `legal.imprint.*`, `legal.privacy.title`)

**Interfaces:**
- Consumes: `getImprint()` aus `@/lib/env.server` (Task 2), `LegalPageLayout` (Task 4), `personalInfo` aus `src/lib/data.ts`.

- [x] **Step 1: Failing tests** in `legal-content.test.ts`: rendered imprint uses synthetic env-provided address/email, omits unset phone; DE/EN privacy components render named processors, their documented transfer basis (Vercel DPF where applicable; Formspree SCCs), contact email, rights and local-storage purpose.
- [x] **Step 2:** `npm test` → FAIL because legal content components do not exist.
- [x] **Step 3: Beide Pages** – `setRequestLocale(locale)`, `generateMetadata` mit lokalisiertem Titel und `robots: { index: true }`. Keine eigene `generateStaticParams` nötig (vom Layout geerbt) – mit Build-Output prüfen.
- [x] **Step 4: Impressum-Inhalt** (Labels übersetzt, Inhalt gleich):
  - „Angaben gemäß § 5 DDG“ – `Joseph Alzieb – Software Solutions`, `{street}`, `{postalCode} {city}`, Deutschland
  - Kontakt: E-Mail `{email}`, Telefon `{phone}` (Zeile nur wenn gesetzt)
  - Umsatzsteuer: Kleinunternehmer-Satz (Global Constraints)
  - „Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV“: Joseph Alzieb, gleiche Anschrift
  - Verbraucherstreitbeilegung: „Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.“ (keine OS-Plattform-Verlinkung – EU-OS-Plattform ist seit 20.07.2025 eingestellt)
  - Haftung für Links (kurz)
- [x] **Step 5: Datenschutzerklärung** (DE in `privacy-de.tsx`, EN-Übersetzung in `privacy-en.tsx`; jeweils eine Server-Komponente, die `imprint: ImprintData` als Prop erhält). Abschnitte:
  1. Verantwortlicher (Name, Anschrift, E-Mail aus `imprint`)
  2. Hosting: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA – technical request/log data (IP, timestamp, requested path, browser/device data), Art. 6 Abs. 1 lit. f DSGVO; Vercel states primary processing is in the US and is currently certified under the EU-U.S. DPF; use SCCs/other safeguards where applicable; link to Vercel Privacy Notice and DPA (note DPA scope is Pro/Enterprise).
  3. Contact form: Formspree, Inc. (US; hosted on AWS US) – name, email, message; Art. 6 Abs. 1 lit. b or f DSGVO as applicable; retain as needed under provider/account retention settings, not a hard-coded 30-day claim; provider states it relies on EU SCCs as processor and is not active in DPF; link Privacy Policy and Security page. Include conditional note that if Formspree forwards to the current Gmail recipient, Google processes the email notification; link Google privacy policy.
  4. Kontakt per E-Mail
  5. Local storage: `theme` preference (`light`/`dark`) saved in `localStorage` to remember the visitor's display choice; no analytics/marketing tracking on this site.
  6. Schriftarten: lokal ausgeliefert, keine Verbindung zu Google
  7. Externe Links (GitHub, LinkedIn, Zertifikats-URLs) – Datenverarbeitung erst nach Klick
  8. Betroffenenrechte (Art. 15–21 DSGVO), Beschwerderecht bei LDI NRW
  9. Stand: Dezember 2026
- [x] **Step 6:** ThemeToggle prüfen (`localStorage` key `theme`) – copy names the actual stored preference; no analytics or marketing cookies are present.
- [x] **Step 7: Verify** `npm run build` (with synthetic non-personal env values for a successful check) → Route-Liste enthält `/en/impressum`, `/de/impressum`, `/en/datenschutz`, `/de/datenschutz` als ● SSG. Without `IMPRINT_CITY` → build fails with `IMPRINT_CITY`. Then run Task 4 cross-route browser check.
- [x] **Step 8: Commit** `feat: add imprint and privacy policy pages (de/en)`

---

### Task 6: Freelance-Hinweis „Software Solutions“

**Files:**
- Modify: `src/lib/data.ts`, `src/components/Hero.tsx`, `src/components/About.tsx`, `src/components/Services.tsx` (nur falls Subtitle-Markup nötig), `src/components/Footer.tsx`, `src/messages/*.json`

**Interfaces:**
- Produces: in `personalInfo`: `freelanceBusiness: "Software Solutions"`.

- [x] **Step 1: Hero-Badge** über der Begrüßung: kleines Pill mit grünem Puls-Punkt, Text `hero.freelance_badge` – DE „Verfügbar für Freelance-Projekte“, EN „Available for freelance projects“. Klick scrollt zu `#contact`.
- [x] **Step 2: About-Text** – `about.p1` erweitern: DE „… Neben meiner Festanstellung arbeite ich nebenberuflich als Freelancer unter dem Namen Software Solutions.“ / EN „… Alongside my full-time position, I work as a freelancer under the name Software Solutions.“
- [x] **Step 3: About-Karte** – 5. Info-Karte (`FiBriefcase`-Variante, z. B. `FiZap`), Label `about.freelance` („Freelance“), Value `personalInfo.freelanceBusiness`, `col-span-2` damit das 2er-Grid aufgeht.
- [x] **Step 4: Services-Untertitel** – DE „Als Freelancer (Software Solutions) unterstütze ich Sie bei:“ / EN „As a freelancer (Software Solutions), I can help you with:“
- [x] **Step 5: Footer** – Zeile `Software Solutions · Freelance Software Development` (`footer.business`).
- [x] **Step 6: Verify** `npm run dev`, `/de` und `/en`: alle vier Stellen sichtbar, mobil (375 px) kein Layoutbruch (Skill `playwright-cli`, Screenshot).
- [x] **Step 7: Commit** `feat: mention freelance business Software Solutions`

---

### Task 7: Deploy-Doku & Abschlussprüfung

**Files:**
- Create: `src/lib/viewport.ts`, `src/lib/viewport.test.ts`, `src/lib/theme.ts`, `src/lib/theme.test.ts`
- Modify: `README.md`, `src/components/AnimatedSection.tsx`, `src/components/Hero.tsx`, `src/components/ThemeToggle.tsx`, `src/components/Skills.tsx`, `src/content/legal/privacy-en.tsx`

- [x] **Step 1: Failing tests** in `viewport.test.ts` and `theme.test.ts`: mobile/desktop reveal margins (`375px → -30px`, `768px → -80px`), valid stored theme overrides system preference, absent/invalid value follows system preference, toggling flips theme.
- [x] **Step 2:** `npm test` → FAIL because `src/lib/viewport.ts` and `src/lib/theme.ts` do not exist.
- [x] **Step 3:** Implement pure viewport/theme helpers; use `useSyncExternalStore` for viewport/theme snapshots; derive Hero typewriter completion from text length; remove the two unused Skills imports; escape apostrophes in English JSX.
- [x] **Step 4: README** – Environment Variables table and Vercel guide. Explicitly require Pro/Enterprise for commercial use (Hobby is non-commercial only), list exact env names, warn that `IMPRINT_*` appear in public rendered legal pages and `NEXT_PUBLIC_FORMSPREE_FORM_ID` is visible in the client bundle, and explain build-time values/redeploy.
- [x] **Step 5: Secret-Scan** `git grep` for the old hard-coded Formspree identifier → no matches; no real address in tracked files; `.env.local` not tracked. Do not inspect `.env.local` contents.
- [x] **Step 6: Full verify** `npm run lint`, `npm test`, successful `npm run build` with synthetic non-personal env values, `npm audit --omit=dev` – all green / no high or critical findings.
- [x] **Step 7: Browser verify** theme persistence/fallback and full typewriter text; no horizontal overflow at 375px.
- [x] **Step 8: Commit** `chore: finalize deployment readiness and lint`

---

## Offene Punkte für den User (vor Go-Live)

- Echte Werte für `IMPRINT_STREET`, `IMPRINT_POSTAL_CODE`, `IMPRINT_CITY`, optional `IMPRINT_PHONE` in `.env.local` und in Vercel eintragen.
- Für kommerzielle Nutzung Vercel Pro oder Enterprise verwenden; Hobby ist laut Vercel nur für private/nicht-kommerzielle Nutzung und der veröffentlichte DPA gilt für Pro/Enterprise.
- Bei Formspree vor Livegang die SCC-/Auftragsverarbeitungsbedingungen für das konkrete Konto prüfen; die offizielle Sicherheitsseite nennt SCCs, die DPF-Liste führt Formspree derzeit als inactive/withdrawn.
- Nebentätigkeit gegenüber GEBIT laut Arbeitsvertrag anzeigen/genehmigen lassen.
- Rechtstexte sind eine fundierte Vorlage, keine Rechtsberatung – optional mit e-recht24-Generator gegenprüfen.
