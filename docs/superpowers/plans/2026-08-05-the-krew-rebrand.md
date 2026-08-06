# The Krew Rebrand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the existing KARMA marketing site (React/Vite app + static loading splash) to **The Krew**, using the real brand assets and pricing content the client provided, without changing the site's architecture.

**Architecture:** No new subsystems. This is a content/token/asset swap across an existing small React app (`web/`) and a standalone static HTML file (`LOADING/index.html`). Each task touches one clear area (tokens, one component, or one file) and ends with something you can look at in a browser.

**Tech Stack:** React 19 + Vite (no test runner configured — verification is `npm run lint`, `npm run build`, and manual browser checks, per the spec). Plain CSS with custom properties, no CSS framework.

## Global Constraints

- Spec: `docs/superpowers/specs/2026-08-05-the-krew-rebrand-design.md` — every task below implements a section of it.
- No automated test suite exists and none is being added — this is a marketing site, adding a test framework is out of scope (YAGNI).
- Do not fabricate case-study content or images for the "Proyectos" section — use generic placeholder copy only (spec decision, confirmed with user).
- Real business data (prices, deliverables, contact info) must match the one-pager exactly — do not invent or round numbers.
- Judgment call made in this plan (flagged again in Task 5): since the client's one-pager doesn't mark a "recommended" plan, **Momentum** (the middle-priced $360 plan) is set as `featured: true`, following the common middle-tier-recommended pricing convention. This is a one-line boolean in `packages.js` and easy to change later.
- Assets referenced throughout: `web/src/assets/brand/` (already contains both the old KARMA files and the new brand files — see Task 1 for the exact rename mapping).

---

### Task 1: Rename brand assets to clean, code-friendly names

**Files:**
- Modify (rename): `web/src/assets/brand/Recurso 1THE KREW LOGO.png` → `web/src/assets/brand/mascot-cream.png`
- Modify (rename): `web/src/assets/brand/Recurso 3THE KREW LOGO 1.png` → `web/src/assets/brand/mascot-wine.png`
- Modify (rename): `web/src/assets/brand/THE KREW_Mesa de trabajo 1.png` → `web/src/assets/brand/wordmark-wine.png`

**Interfaces:**
- Produces: three stable file paths (`mascot-cream.png`, `mascot-wine.png`, `wordmark-wine.png` under `web/src/assets/brand/`) that Tasks 4, 5, and 7 import/reference directly.

- [ ] **Step 1: Rename the three new asset files**

Run:
```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git mv "web/src/assets/brand/Recurso 1THE KREW LOGO.png" "web/src/assets/brand/mascot-cream.png"
git mv "web/src/assets/brand/Recurso 3THE KREW LOGO 1.png" "web/src/assets/brand/mascot-wine.png"
git mv "web/src/assets/brand/THE KREW_Mesa de trabajo 1.png" "web/src/assets/brand/wordmark-wine.png"
```

- [ ] **Step 2: Verify the rename**

Run: `ls "web/src/assets/brand/"`
Expected: `mascot-cream.png`, `mascot-wine.png`, `wordmark-wine.png` present alongside the still-untouched `Karma.png`, `Karma_Kaiju_1.png`, `Karma_Kaiju_2.png`, `LOGO THE Krew.jpeg`, `Servicios Marketing THE KREW.jpeg`.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "Rename The Krew brand assets to code-friendly filenames"
```

---

### Task 2: Design tokens — wine/cream palette + Bebas Neue font

**Files:**
- Modify: `web/src/index.css` (full file — current content is 51 lines, shown in spec context)
- Create: `web/src/assets/fonts/BebasNeue-Regular.ttf` (copied from `TIPOGRAFIAS/TIPOGRAIA Bebas_Neue/BebasNeue-Regular.ttf`)

**Interfaces:**
- Produces: CSS custom properties `--bg`, `--bg-soft`, `--bg-cream` (new), `--text`, `--text-dim`, `--accent`, `--border`, `--sans`, `--body` on `:root`, plus a loaded `'Bebas Neue'` font family. Every other task's CSS relies on these names being unchanged.

- [ ] **Step 1: Copy the font file**

Run:
```bash
mkdir -p "web/src/assets/fonts"
cp "TIPOGRAFIAS/TIPOGRAIA Bebas_Neue/BebasNeue-Regular.ttf" "web/src/assets/fonts/BebasNeue-Regular.ttf"
```

- [ ] **Step 2: Replace `web/src/index.css` with the new tokens and font-face**

```css
@font-face {
  font-family: 'Bebas Neue';
  src: url('./assets/fonts/BebasNeue-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

:root {
  --bg: #2C0A0D;
  --bg-soft: #3A0F13;
  --bg-cream: #FDF2E1;
  --text: #F7E9D4;
  --text-dim: #C9B79E;
  --accent: #6E1620;
  --border: rgba(247, 233, 212, 0.16);

  --sans: 'Bebas Neue', system-ui, 'Segoe UI', Roboto, sans-serif;
  --body: system-ui, 'Segoe UI', Roboto, sans-serif;

  font: 16px/1.5 var(--body);
  color-scheme: dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
}

#root {
  min-height: 100svh;
}

h1, h2, h3 {
  font-family: var(--sans);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text);
  margin: 0;
}

p {
  margin: 0;
  color: var(--text-dim);
}

a {
  color: inherit;
}
```

- [ ] **Step 3: Verify in the browser**

Run: `cd web && npm run dev`, open the printed local URL.
Expected: page background is deep wine (`#2C0A0D`), body text is dim tan, headings render in Bebas Neue (condensed all-caps look, not the previous generic sans fallback). It's fine that images/colors elsewhere still look like KARMA — later tasks fix those.

- [ ] **Step 4: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/index.css web/src/assets/fonts/BebasNeue-Regular.ttf
git commit -m "Add Bebas Neue font and wine/cream design tokens"
```

---

### Task 3: ContentCard — support image-less placeholder cards

**Files:**
- Modify: `web/src/components/ContentCard.jsx` (full file, currently 19 lines)
- Modify: `web/src/components/ContentCard.css` (add one rule, currently 61 lines)

**Interfaces:**
- Consumes: nothing new.
- Produces: `ContentCard` now treats `image` as optional — when falsy, it renders a `.content-card__placeholder` div instead of an `<img>`. Task 4's `projects` array (no `image` key) relies on this.

- [ ] **Step 1: Replace `web/src/components/ContentCard.jsx`**

```jsx
import './ContentCard.css';

export default function ContentCard({ image, tag, title, description, href }) {
  const Wrapper = href ? 'a' : 'div';

  return (
    <Wrapper className="content-card" href={href}>
      <div className="content-card__media">
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <div className="content-card__placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="content-card__body">
        {tag && <span className="content-card__tag">{tag}</span>}
        <h3 className="content-card__title">{title}</h3>
        {description && <p className="content-card__description">{description}</p>}
      </div>
    </Wrapper>
  );
}
```

- [ ] **Step 2: Add the placeholder style to `web/src/components/ContentCard.css`**

Add this rule anywhere after `.content-card__media` (e.g. right after the existing `.content-card__media { ... }` block):

```css
.content-card__placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--bg-soft), var(--accent));
}
```

- [ ] **Step 3: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/components/ContentCard.jsx web/src/components/ContentCard.css
git commit -m "Support image-less placeholder cards in ContentCard"
```

---

### Task 4: App.jsx / App.css — header, hero, and Proyectos placeholders

**Files:**
- Modify: `web/src/App.jsx` (full file, currently 60 lines)
- Modify: `web/src/App.css` (full file, currently 52 lines)
- Modify: `web/index.html:6` (`<title>`)
- Delete: `web/src/assets/brand/Karma.png`, `web/src/assets/brand/Karma_Kaiju_1.png`, `web/src/assets/brand/Karma_Kaiju_2.png` (no longer imported by anything in `web/src` after this task)

**Interfaces:**
- Consumes: `ContentCard`'s optional-`image` behavior (Task 3); `mascot-cream.png` and `wordmark-wine.png` (Task 1).
- Produces: `.brand-lockup` CSS class (mascot + masked wordmark) that Task 5 does **not** reuse (packages section uses its own wine-on-cream lockup directly in `PackagesSection.jsx`), but establishes the mask-image pattern referenced in the spec.

- [ ] **Step 1: Replace `web/src/App.jsx`**

```jsx
import mascotCream from './assets/brand/mascot-cream.png';
import CardGrid from './components/CardGrid';
import PackagesSection from './components/PackagesSection';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    tag: 'Branding',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    tag: 'Social Media',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    tag: 'Diseño Web',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
];

function App() {
  return (
    <>
      <header className="site-header">
        <div className="brand-lockup">
          <img src={mascotCream} className="brand-lockup__mascot" alt="" />
          <span className="brand-lockup__wordmark" role="img" aria-label="THE KREW" />
        </div>
      </header>

      <main className="container">
        <section className="hero-section">
          <h1>Trabajo que deja huella</h1>
          <p>Agencia de marketing. Contenido, campañas y crecimiento con actitud.</p>
        </section>

        <section className="work-section">
          <h2>Proyectos</h2>
          <CardGrid items={projects} />
        </section>
      </main>

      <section className="packages-section">
        <h2 className="packages-section__title">Paquetes de servicio</h2>
        <PackagesSection />
      </section>

      <SocialBar />
    </>
  );
}

export default App;
```

- [ ] **Step 2: Replace `web/src/App.css`**

```css
.site-header {
  display: flex;
  justify-content: center;
  padding: 28px 0;
  border-bottom: 1px solid var(--border);
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-lockup__mascot {
  height: 40px;
  width: auto;
}

.brand-lockup__wordmark {
  display: block;
  width: 120px;
  height: 34px;
  background-color: var(--text);
  -webkit-mask-image: url('./assets/brand/wordmark-wine.png');
  mask-image: url('./assets/brand/wordmark-wine.png');
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: left center;
  mask-position: left center;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.hero-section {
  text-align: center;
  padding: 90px 0 70px;
}

.hero-section h1 {
  font-size: 48px;
  margin-bottom: 16px;
}

.hero-section p {
  font-size: 18px;
}

.work-section {
  padding-bottom: 100px;
}

.work-section h2 {
  font-size: 22px;
  margin-bottom: 28px;
}

.packages-section {
  padding: 60px 24px 100px;
}

.packages-section__title {
  max-width: 1100px;
  margin: 0 auto 28px;
  font-size: 22px;
  text-align: center;
}
```

- [ ] **Step 3: Update the page title**

In `web/index.html`, change line 6 from:
```html
    <title>KARMA AGENCY</title>
```
to:
```html
    <title>THE KREW</title>
```

- [ ] **Step 4: Delete the now-unused old brand assets**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git rm "web/src/assets/brand/Karma.png" "web/src/assets/brand/Karma_Kaiju_1.png" "web/src/assets/brand/Karma_Kaiju_2.png"
```

- [ ] **Step 5: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL.
Expected: header shows the cream fox mascot next to a cream "THE KREW" wordmark (no visible box/seam around the wordmark — if the mask looks clipped or oddly padded, adjust `mask-position`/`width`/`height` on `.brand-lockup__wordmark` until it reads cleanly, then re-check). Hero text has no Karma wording. "Proyectos" section shows 3 cards with a wine-to-dark gradient block instead of a photo, tagged Branding/Social Media/Diseño Web, titled "Próximamente". Browser tab title is "THE KREW".

- [ ] **Step 6: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 7: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add -A
git commit -m "Rebrand header, hero, and Proyectos section to The Krew"
```

---

### Task 5: Packages — real Krew pricing data + cream section theme

**Files:**
- Modify: `web/src/data/packages.js` (full file, currently 53 lines)
- Modify: `web/src/components/PackagesSection.jsx` (full file, currently 60 lines)
- Modify: `web/src/components/PackagesSection.css` (full file, currently 193 lines)

**Interfaces:**
- Consumes: `mascot-wine.png` (Task 1); `--bg-cream`, `--accent`, `--text` tokens (Task 2).
- Produces: `packages` array items now shaped as `{ id, name, tier, promise, price, priceUnit, featured, badgeColor, deliverables }` — note `duration`/`hours` fields are **removed**, replaced by `price`/`priceUnit`. No other file reads from `packages.js` besides `PackagesSection.jsx`, so this is a safe, self-contained shape change.

- [ ] **Step 1: Replace `web/src/data/packages.js`**

```js
export const packages = [
  {
    id: 'impulso',
    name: 'Impulso',
    tier: 'Básico',
    promise: 'Presencia constante en redes con contenido profesional cada mes.',
    price: '$260',
    priceUnit: 'mensuales',
    featured: false,
    badgeColor: 'dark',
    deliverables: [
      '8 piezas de contenido (4 reels + 4 posts)',
      'Historias de seguimiento',
      'Plan de contenido mensual',
      'Manejo de Facebook, Instagram y TikTok',
      'Community management básico',
      'Reporte de resultados mensual',
    ],
  },
  {
    id: 'momentum',
    name: 'Momentum',
    tier: 'Estándar',
    promise: 'Más contenido y estrategia activa para ganar tracción cada mes.',
    price: '$360',
    priceUnit: 'mensuales',
    featured: true,
    badgeColor: 'red',
    deliverables: [
      '12 piezas de contenido (8 reels + 4 posts)',
      'Historias de seguimiento',
      'Estrategia mensual',
      'Manejo de Facebook, Instagram y TikTok',
      'Community management activo',
      'Reporte de resultados mensual',
    ],
  },
  {
    id: 'traccion',
    name: 'Tracción',
    tier: 'Premium',
    promise: 'Sistema completo enfocado en captar clientes y medir el negocio.',
    price: '$500',
    priceUnit: 'mensuales',
    featured: false,
    badgeColor: 'mint',
    deliverables: [
      '12 piezas de contenido (10 reels + 2 posts)',
      'Historias de seguimiento',
      'Estrategia mensual con enfoque en captar clientes',
      'Manejo de Facebook, Instagram, TikTok y LinkedIn',
      'Community management proactivo',
      'Campañas de captación de clientes (1 al mes)',
      'Reporte de métricas de negocio',
      'Nota: +$100 de inversión en pauta para visualizaciones y alcance',
    ],
  },
];
```

- [ ] **Step 2: Replace `web/src/components/PackagesSection.jsx`**

```jsx
import { useState } from 'react';
import mascotWine from '../assets/brand/mascot-wine.png';
import { packages } from '../data/packages';
import './PackagesSection.css';

export default function PackagesSection() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="packages">
      <div className="packages__head packages__row">
        <span>Paquete</span>
        <span>Promesa</span>
        <span>Precio</span>
      </div>

      {packages.map((pkg) => {
        const isOpen = openId === pkg.id;
        return (
          <div className="packages__item" key={pkg.id}>
            <div className={`packages__badge packages__badge--${pkg.badgeColor}`}>
              <img src={mascotWine} className="packages__badge-mark" alt="" />
              <p className="packages__badge-label">
                {pkg.featured ? 'Paquete recomendado' : `Paquete · ${pkg.tier}`}
              </p>
              <h3 className="packages__badge-title">{pkg.name}</h3>
              <p className="packages__badge-sub">
                {pkg.featured ? 'El que el diagnóstico sugiere en la mayoría de casos.' : pkg.promise}
              </p>
            </div>

            <button
              type="button"
              className="packages__row packages__trigger"
              onClick={() => setOpenId(isOpen ? null : pkg.id)}
              aria-expanded={isOpen}
            >
              <span className="packages__name">
                {pkg.name}
                <em>{pkg.tier}</em>
              </span>
              <span className="packages__promise">{pkg.promise}</span>
              <span className="packages__price">
                {pkg.price} <em>{pkg.priceUnit}</em>
              </span>
            </button>

            {isOpen && (
              <div className="packages__details">
                <ul>
                  {pkg.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 3: Replace `web/src/components/PackagesSection.css`**

```css
.packages {
  --ink: #2C0A0D;
  --ink-dim: rgba(44, 10, 13, 0.65);
  position: relative;
  max-width: 1100px;
  margin: 0 auto;
  border-top: 1px solid var(--ink-dim);
  background: var(--bg-cream);
  color: var(--ink);
  border-radius: 4px;
  overflow: hidden;
}

.packages__row {
  display: grid;
  grid-template-columns: 1.4fr 2.4fr 1.2fr;
  align-items: center;
  gap: 24px;
  padding: 18px 24px;
  text-align: left;
}

.packages__head {
  background: rgba(44, 10, 13, 0.06);
  font-family: var(--sans);
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--ink-dim);
}

.packages__item {
  position: relative;
  border-bottom: 1px solid rgba(44, 10, 13, 0.12);
}

.packages__trigger {
  width: 100%;
  background: none;
  border: none;
  color: var(--ink);
  cursor: pointer;
  font: inherit;
  transition: background 0.2s ease;
}

.packages__trigger:hover {
  background: rgba(44, 10, 13, 0.05);
  box-shadow: inset 3px 0 0 var(--accent);
}

.packages__name {
  display: flex;
  flex-direction: column;
  font-family: var(--sans);
  font-size: 16px;
}

.packages__name em {
  font-style: normal;
  font-family: var(--body);
  font-size: 12px;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 2px;
}

.packages__promise {
  font-size: 14px;
  color: var(--ink-dim);
}

.packages__price {
  font-family: var(--sans);
  font-size: 16px;
  text-align: right;
  color: var(--accent);
}

.packages__price em {
  font-style: normal;
  font-family: var(--body);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-left: 4px;
  color: var(--ink-dim);
}

.packages__details {
  padding: 0 24px 24px 24px;
  background: rgba(44, 10, 13, 0.03);
}

.packages__details ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.packages__details li {
  font-size: 14px;
  color: var(--ink-dim);
}

/* Floating badge: only appears while hovering its own row */
.packages__badge {
  position: absolute;
  bottom: calc(100% + 14px);
  left: 50%;
  width: 200px;
  padding: 16px;
  border-radius: 2px;
  transform: translateX(-50%) rotate(-1.5deg) scale(0.96);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
  z-index: 3;
}

.packages__item:hover .packages__badge {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) rotate(-1.5deg) scale(1);
}

.packages__badge::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 28px;
  width: 1px;
  height: 14px;
  background: currentColor;
  opacity: 0.4;
}

.packages__badge--red {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 18px 30px -10px rgba(110, 22, 32, 0.5);
}

.packages__badge--mint {
  background: var(--bg-cream);
  color: var(--accent);
  border: 1px solid rgba(110, 22, 32, 0.2);
  box-shadow: 0 18px 30px -10px rgba(110, 22, 32, 0.25);
}

.packages__badge--dark {
  background: #2C0A0D;
  color: #fff;
  box-shadow: 0 18px 30px -10px rgba(0, 0, 0, 0.6);
}

.packages__badge-mark {
  width: 22px;
  height: auto;
  display: block;
}

.packages__badge-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 10px;
  opacity: 0.75;
}

.packages__badge-title {
  font-size: 22px;
  margin-top: 4px;
  color: inherit;
}

.packages__badge-sub {
  font-size: 12px;
  margin-top: 8px;
  opacity: 0.85;
  color: inherit;
}

@media (max-width: 760px) {
  .packages__row {
    grid-template-columns: 1fr;
    gap: 8px;
    text-align: left;
  }

  .packages__price {
    text-align: left;
  }

  .packages__badge {
    display: none;
  }
}
```

- [ ] **Step 4: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL, scroll to "Paquetes de servicio".
Expected: light cream section (not dark), three rows — Impulso $260, Momentum $360, Tracción $500 — each showing "mensuales" next to the price. Clicking a row expands the real deliverables list (no "hours" line above it anymore). Hovering a row shows the floating badge with the small wine fox icon instead of a "K." letter. Momentum's badge reads "Paquete recomendado".

- [ ] **Step 5: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 6: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/data/packages.js web/src/components/PackagesSection.jsx web/src/components/PackagesSection.css
git commit -m "Replace package data with real Krew pricing and cream section theme"
```

---

### Task 6: SocialBar — real contact links

**Files:**
- Modify: `web/src/components/SocialBar.jsx` (full file, currently 79 lines)

**Interfaces:**
- Consumes: nothing from earlier tasks.
- Produces: nothing consumed elsewhere — `SocialBar` is only used once, in `App.jsx` (unchanged from Task 4).

- [ ] **Step 1: Replace `web/src/components/SocialBar.jsx`**

```jsx
import './SocialBar.css';

const links = [
  {
    name: 'WhatsApp',
    href: 'https://wa.me/+593992756322',
    className: 'social-bar__item--whatsapp',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="#fff">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61591612276570',
    className: 'social-bar__item--facebook',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="#fff">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/the.krew.agcy/',
    className: 'social-bar__item--instagram',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="#fff" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Sitio web',
    href: 'https://thekrewmkt.com',
    className: 'social-bar__item--web',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9s1.3-6.4 3.8-9z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:contacto@thekrewmkt.com',
    className: 'social-bar__item--email',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    name: 'Compartir',
    href: '#',
    className: 'social-bar__item--share',
    isShare: true,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#111" strokeWidth="1.8">
        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
        <path d="M16 7l-4-4-4 4" />
        <path d="M12 3v13" />
      </svg>
    ),
  },
];

export default function SocialBar() {
  const handleShare = async (event) => {
    event.preventDefault();
    if (navigator.share) {
      await navigator.share({ title: 'THE KREW', url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <nav className="social-bar" aria-label="Redes sociales">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target={link.isShare ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={link.name}
          className={`social-bar__item ${link.className}`}
          onClick={link.isShare ? handleShare : undefined}
        >
          {link.icon}
        </a>
      ))}
    </nav>
  );
}
```

- [ ] **Step 2: Add the two new icon backgrounds to `web/src/components/SocialBar.css`**

Add after the existing `.social-bar__item--instagram` rule:

```css
.social-bar__item--web {
  background: var(--accent);
}

.social-bar__item--email {
  background: #2C0A0D;
}
```

- [ ] **Step 3: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL.
Expected: the floating social bar (bottom-right) now has 6 icons: WhatsApp, Facebook, Instagram, a globe (website), an envelope (email), and Compartir. Hover each — they should open the correct real URLs in a new tab (check via right-click "copy link" or inspect `href`, since actually opening WhatsApp/Facebook isn't necessary to verify the link text is correct).

- [ ] **Step 4: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 5: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/components/SocialBar.jsx web/src/components/SocialBar.css
git commit -m "Update social bar with The Krew's real contact links"
```

---

### Task 7: LOADING/index.html — static splash rebrand

**Files:**
- Modify: `LOADING/index.html` (full file, currently 117 lines)
- Create: `LOADING/IMG/mascot-cream.png` (copied from `web/src/assets/brand/mascot-cream.png`)
- Create: `LOADING/IMG/wordmark-wine.png` (copied from `web/src/assets/brand/wordmark-wine.png`)
- Delete: `LOADING/IMG/Karma.png`, `LOADING/IMG/Karma_Kaiju_1.png`, `LOADING/IMG/Karma_Kaiju_2.png`

**Interfaces:**
- Consumes: `mascot-cream.png`, `wordmark-wine.png` (Task 1 renamed these under `web/src/assets/brand/`; this task copies them into `LOADING/IMG/` since it's a separate static page with its own image folder, not part of the Vite build).
- Produces: nothing — this file is not imported by anything else.

- [ ] **Step 1: Copy the two needed assets into `LOADING/IMG/`**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
cp "web/src/assets/brand/mascot-cream.png" "LOADING/IMG/mascot-cream.png"
cp "web/src/assets/brand/wordmark-wine.png" "LOADING/IMG/wordmark-wine.png"
```

- [ ] **Step 2: Delete the old KARMA images from `LOADING/IMG/`**

```bash
git rm "LOADING/IMG/Karma.png" "LOADING/IMG/Karma_Kaiju_1.png" "LOADING/IMG/Karma_Kaiju_2.png"
```

- [ ] **Step 3: Replace `LOADING/index.html`**

```html
<!DOCTYPE html>
<html lang="es">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>The Krew — Página de carga</title>
	<style>
		html, body {
			margin: 0;
			padding: 0;
			height: 100%;
			background: #2C0A0D;
		}

		/* Contenedor centrado: logo + loader */
		.preload-wrap {
			position: fixed;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			display: flex;
			flex-direction: column;
			align-items: center;
			z-index: 100;
		}

		/* Logo central: mascota + wordmark, ambos en color crema */
		.krew-logo {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 16px;
			margin-bottom: 36px;
		}

		.krew-logo__mascot {
			width: 160px;
			max-width: 40vw;
			height: auto;
		}

		.krew-logo__wordmark {
			width: 260px;
			max-width: 60vw;
			height: 70px;
			background-color: #F7E9D4;
			-webkit-mask-image: url('IMG/wordmark-wine.png');
			mask-image: url('IMG/wordmark-wine.png');
			-webkit-mask-size: contain;
			mask-size: contain;
			-webkit-mask-repeat: no-repeat;
			mask-repeat: no-repeat;
			-webkit-mask-position: center;
			mask-position: center;
		}

		/* ---------pre carga--------------------------------------*/
		.loader {
			position: relative;
			width: 220px;
			height: 44px;
			opacity: 0.9;
		}
		#movingBallG {
			position: relative;
			width: 220px;
			height: 44px;
		}
		.movingBallLineG {
			position: absolute;
			left: 0px;
			top: 50%;
			height: 1px;
			width: 220px;
			background: rgba(247,233,212,0.21);
		}
		.movingBallG {
			position: absolute;
			top: 0;
			left: 0;
			width: 44px;
			height: 44px;
			animation-name: bounce_movingBallG;
			animation-duration: 3s;
			animation-iteration-count: infinite;
			animation-timing-function: ease-in-out;
		}
		.movingBallG img {
			width: 100%;
			height: 100%;
			object-fit: contain;
			display: block;
			/* animcacion) */
			animation-name: face_direction;
			animation-duration: 3s;
			animation-iteration-count: infinite;
			animation-timing-function: ease-in-out;
		}

		/* Movimiento de izquierda a derecha y vuelta */
		@keyframes bounce_movingBallG {
			0%   { left: 0px; }
			50%  { left: 176px; } /* 220 (línea) - 44 (mascota) */
			100% { left: 0px; }
		}

		/* Voltea la mascota para que mire hacia donde avanza */
		@keyframes face_direction {
			0%   { transform: scaleX(0); }   /* giro en el extremo izquierdo */
			5%   { transform: scaleX(-1); }  /* mira derecha mientras avanza */
			45%  { transform: scaleX(-1); }
			50%  { transform: scaleX(0); }   /* giro en el extremo derecho */
			55%  { transform: scaleX(1); }   /* mira izquierda mientras vuelve */
			95%  { transform: scaleX(1); }
			100% { transform: scaleX(0); }   /* giro en el extremo izquierdo */
		}
	</style>
</head>
<body>

	<div class="preload-wrap">
		<!-- Logo central: mascota + wordmark -->
		<div class="krew-logo">
			<img class="krew-logo__mascot" src="IMG/mascot-cream.png" alt="The Krew">
			<span class="krew-logo__wordmark" role="img" aria-label="THE KREW"></span>
		</div>

		<!-- Loader: mascota que rebota y mira hacia donde va -->
		<div class="loader">
			<div id="movingBallG">
				<div class="movingBallLineG"></div>
				<div id="movingBallG_1" class="movingBallG">
					<img src="IMG/mascot-cream.png" alt="cargando">
				</div>
			</div>
		</div>
	</div>

</body>
</html>
```

- [ ] **Step 4: Verify in the browser**

Open `LOADING/index.html` directly (double-click it, or drag it into a browser tab).
Expected: wine background, cream fox mascot + cream "THE KREW" wordmark centered, and below it a small mascot icon bouncing left-right along a thin line, flipping to face its direction of travel. No broken image icons.

- [ ] **Step 5: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add -A
git commit -m "Rebrand LOADING splash page to The Krew"
```

---

### Task 8: Final verification pass

**Files:** none modified unless stragglers are found.

**Interfaces:** none — this task only verifies the combined output of Tasks 1–7.

- [ ] **Step 1: Grep for any remaining old-brand references**

Run:
```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
grep -ril "karma" web/src web/index.html LOADING/index.html
grep -ril "kaiju" web/src LOADING/index.html
```
Expected: no output (no matches). If anything shows up, open that file, fix the stray reference, and re-run this step.

- [ ] **Step 2: Production build**

Run: `cd web && npm run build`
Expected: build succeeds with no errors (this also validates that no deleted asset is still imported anywhere).

- [ ] **Step 3: Full lint pass**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 4: Manual full-page walkthrough**

Run: `cd web && npm run dev`, open the local URL, and check top to bottom:
- Header: cream mascot + wordmark, no Karma logo.
- Hero: no Karma wording.
- Proyectos: 3 gradient placeholder cards, "Próximamente" copy, no kaiju images.
- Paquetes: cream section, Impulso/Momentum/Tracción with $260/$360/$500 and real deliverables, wine fox icon on the hover badge.
- Social bar: WhatsApp, Facebook, Instagram, Sitio web, Email, Compartir — 6 icons, correct hrefs.
- Browser tab title: "THE KREW".

Then open `LOADING/index.html` directly and re-check the splash animation renders correctly.

- [ ] **Step 5: Commit any final fixes**

Only if Step 1 or the manual walkthrough turned up something to fix:
```bash
git add -A
git commit -m "Fix remaining Krew rebrand stragglers"
```
