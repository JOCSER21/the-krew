# Brand Content Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace placeholder/generic copy on The Krew's site with real content from the brand/business document — the hero message, two real case studies in Proyectos, and a new Servicios section — without touching any other section's existing copy, pricing, or contact data.

**Architecture:** Pure content + one new component on the existing React/Vite app. `ServicesSection` follows the exact same structural pattern as the existing `ProcessSection` (data array + `.map()`, title owned by `App.jsx`), reusing the already-built `Reveal` scroll-reveal wrapper — no new animation technique, no new npm dependency.

**Tech Stack:** Same as the existing app — React 19 + Vite, plain CSS with custom properties, no animation library, no test runner. Verification is `npm run lint`, `npm run build`, and manual browser checks (established convention for this project).

## Global Constraints

- No new npm dependencies. No new external services.
- No automated test suite exists and none is being added.
- Case-study copy (Proyectos) and Servicios copy must stay grounded in what `docs` — specifically the source document "THE KREW · Documento de Marca y Modelo de Negocio" — actually states. Do not invent statistics, client results, or claims it doesn't make.
- Existing copy in `PackagesSection`, `CtaSection`, `Footer`, and `ProcessSection` ("Cómo trabajamos") must NOT change — out of scope for this plan.
- `LOADING/index.html`, pricing data, and contact links (WhatsApp/Instagram/Facebook/website/email) must NOT change — out of scope.
- Every animation must keep following the established "reduced-motion is the default, motion is additive under `prefers-reduced-motion: no-preference`" pattern — this plan does not introduce any new animation, only reuses the existing `Reveal` component and existing CSS patterns, so this constraint is satisfied by construction as long as no task adds a new unguarded transition.

---

### Task 1: Hero copy + real case studies (Proyectos)

**Files:**
- Modify: `web/src/App.jsx` (full file, currently 70 lines)
- Modify: `web/src/components/CardGrid.css` (full file, currently 19 lines)

**Interfaces:**
- No new interfaces. `CardGrid` and `ContentCard` already accept `items` / `{ id, tag, title, description, image?, href? }` — this task only changes the data passed in and `CardGrid`'s grid CSS, not any component signature.

- [ ] **Step 1: Replace `web/src/App.jsx`**

```jsx
import Header from './components/Header';
import CardGrid from './components/CardGrid';
import Reveal from './components/Reveal';
import ProcessSection from './components/ProcessSection';
import PackagesSection from './components/PackagesSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    id: 'hosteria-nantu',
    tag: 'Branding',
    title: 'Hostería Nantu',
    description: 'Cambio de marca completo, de la identidad visual a la gestión de sus redes sociales.',
  },
  {
    id: 'super-centro-oferton',
    tag: 'E-commerce',
    title: 'Súper Centro Ofertón',
    description: 'Tienda online para vender sus productos, más la gestión de sus redes sociales.',
  },
];

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <section className="hero-section" id="inicio">
          <h1>Te explicamos el marketing en tu idioma</h1>
          <p>Y te mostramos los resultados. Que entiendas lo que pagas y veas lo que produce.</p>
        </section>

        <Reveal as="section" className="work-section" id="proyectos">
          <h2>Proyectos</h2>
          <CardGrid items={projects} />
        </Reveal>

        <Reveal as="section" className="process-section" id="proceso">
          <h2 className="process-section__title">Cómo trabajamos</h2>
          <ProcessSection />
        </Reveal>
      </main>

      <Reveal as="section" className="packages-section" id="paquetes">
        <h2 className="packages-section__title">Paquetes de servicio</h2>
        <PackagesSection />
      </Reveal>

      <Reveal as="section" className="cta-section" id="contacto">
        <CtaSection />
      </Reveal>

      <Footer />
      <SocialBar />
    </>
  );
}

export default App;
```

Note: this is the ONLY thing this task changes in `App.jsx` — the hero `<h1>`/`<p>` text, and the `projects` array (3 placeholder entries → 2 real ones). Everything else in the file (imports, section order, other sections) is unchanged from the current file and will be modified again by Task 3 — don't add `ServicesSection` yet, that doesn't exist until Task 2.

- [ ] **Step 2: Replace `web/src/components/CardGrid.css`**

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 28px;
  width: 100%;
}

@media (max-width: 600px) {
  .card-grid {
    grid-template-columns: 1fr;
  }
}
```

This replaces the old fixed `repeat(3, 1fr)` / `@media (max-width: 900px) { repeat(2, 1fr) }` pair with a single `auto-fit` rule that adapts to however many cards are passed in (2 today), plus keeps the existing single-column mobile override (auto-fit alone doesn't force full-width at narrow screens as cleanly as an explicit 1-column rule).

- [ ] **Step 3: Lint and build check**

Run: `cd web && npm run lint && npm run build`
Expected: no errors.

- [ ] **Step 4: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL.
Expected: hero shows "Te explicamos el marketing en tu idioma" / "Y te mostramos los resultados. Que entiendas lo que pagas y veas lo que produce." Proyectos section shows exactly 2 cards (Hostería Nantu — Branding, Súper Centro Ofertón — E-commerce), no image (placeholder block), side by side on desktop with no empty third slot, stacking responsively at narrower widths. Existing scroll-reveal-on-scroll behavior for the Proyectos section still works (unchanged from before).

- [ ] **Step 5: Commit**

```bash
git add web/src/App.jsx web/src/components/CardGrid.css
git commit -m "Update hero copy and replace placeholder projects with real case studies"
```

---

### Task 2: Servicios section component

**Files:**
- Create: `web/src/components/ServicesSection.jsx`
- Create: `web/src/components/ServicesSection.css`

**Interfaces:**
- Consumes: `--accent`, `--text-dim`, `--sans` tokens (existing, unchanged).
- Produces: `<ServicesSection />` — no props, renders the 3-stage services grid (each stage: number, title, subtitle, bulleted deliverables list). Consumed by Task 3 (`App.jsx` wires it in, with its own `<h2>` title in `App.jsx`, matching the existing pattern where `ProcessSection`/`PackagesSection` don't own their own titles either).
- This component is not rendered anywhere until Task 3 — verification here is lint/build only, full visual check happens in Task 3.

- [ ] **Step 1: Create `web/src/components/ServicesSection.jsx`**

```jsx
import './ServicesSection.css';

const stages = [
  {
    number: '01',
    title: 'Consultoría',
    subtitle: 'Diagnosticar antes de construir',
    items: [
      'Análisis del sistema digital actual',
      'Estrategia de posicionamiento de marca',
      'Mapeo de la ruta comercial de tu negocio',
    ],
  },
  {
    number: '02',
    title: 'Construcción',
    subtitle: 'Las plataformas y herramientas que necesitas',
    items: [
      'Sitios web y web-apps',
      'Tiendas online (e-commerce)',
      'Plataformas y diseño a medida',
      'Interfaces pensadas para vender (CRO / UI)',
    ],
  },
  {
    number: '03',
    title: 'Optimización comercial',
    subtitle: 'Lo que mantiene tu negocio creciendo mes a mes',
    items: [
      'Creación de marca y rebranding',
      'Gestión de redes sociales y contenido',
      'Campañas en Google Ads y Meta Ads',
      'Seguimiento automatizado a prospectos',
      'Reportes que muestran qué produjo cada acción',
    ],
  },
];

export default function ServicesSection() {
  return (
    <div className="services">
      {stages.map((stage) => (
        <div className="services__stage" key={stage.number}>
          <span className="services__number">{stage.number}</span>
          <h3 className="services__title">{stage.title}</h3>
          <p className="services__subtitle">{stage.subtitle}</p>
          <ul className="services__list">
            {stage.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `web/src/components/ServicesSection.css`**

```css
.services {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.services__stage {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.services__number {
  font-family: var(--sans);
  font-size: 32px;
  color: var(--accent);
}

.services__title {
  font-size: 18px;
}

.services__subtitle {
  font-size: 14px;
  color: var(--text-dim);
}

.services__list {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.services__list li {
  font-size: 13px;
  color: var(--text-dim);
  padding-left: 14px;
  position: relative;
}

.services__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}

@media (max-width: 900px) {
  .services {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .services {
    grid-template-columns: 1fr;
  }
}
```

Note: `.services` carries its own `max-width: 1100px; margin: 0 auto;` (unlike `.process`, which relies on being nested inside `App.jsx`'s `.container`) because Task 3 places the Servicios section OUTSIDE `<main className="container">`, as a sibling of `.packages-section` — the same reason `.packages` (in `PackagesSection.css`) carries its own `max-width`/`margin: 0 auto` too.

- [ ] **Step 3: Lint and build check**

Run: `cd web && npm run lint && npm run build`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add web/src/components/ServicesSection.jsx web/src/components/ServicesSection.css
git commit -m "Add Servicios section component"
```

---

### Task 3: Wire Servicios into the page — nav, anchors, App.jsx, App.css

**Files:**
- Modify: `web/src/data/navLinks.js` (full file, currently 7 lines)
- Modify: `web/src/App.jsx` (full file — current content is the Task 1 version, 61 lines)
- Modify: `web/src/App.css` (full file, currently 116 lines)
- Modify: `web/src/index.css` (full file, currently 97 lines)
- Modify: `web/src/components/Header.css` (full file, currently 121 lines)

**Interfaces:**
- Consumes: `ServicesSection` (Task 2), `Reveal` (existing).
- Produces: the `servicios` id that `Header`'s and `Footer`'s nav links (both already reading from the shared `navLinks` array) will point at — this is what makes the new nav link actually scroll to the new section.

- [ ] **Step 1: Replace `web/src/data/navLinks.js`**

```js
export const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#contacto', label: 'Contacto' },
];
```

Both `Header.jsx` and `Footer.jsx` already `import { navLinks } from '../data/navLinks'` (from prior work) — no changes needed in either of those two files, they pick up the new 6th link automatically.

- [ ] **Step 2: Replace `web/src/App.jsx`**

```jsx
import Header from './components/Header';
import CardGrid from './components/CardGrid';
import Reveal from './components/Reveal';
import ProcessSection from './components/ProcessSection';
import ServicesSection from './components/ServicesSection';
import PackagesSection from './components/PackagesSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    id: 'hosteria-nantu',
    tag: 'Branding',
    title: 'Hostería Nantu',
    description: 'Cambio de marca completo, de la identidad visual a la gestión de sus redes sociales.',
  },
  {
    id: 'super-centro-oferton',
    tag: 'E-commerce',
    title: 'Súper Centro Ofertón',
    description: 'Tienda online para vender sus productos, más la gestión de sus redes sociales.',
  },
];

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <section className="hero-section" id="inicio">
          <h1>Te explicamos el marketing en tu idioma</h1>
          <p>Y te mostramos los resultados. Que entiendas lo que pagas y veas lo que produce.</p>
        </section>

        <Reveal as="section" className="work-section" id="proyectos">
          <h2>Proyectos</h2>
          <CardGrid items={projects} />
        </Reveal>

        <Reveal as="section" className="process-section" id="proceso">
          <h2 className="process-section__title">Cómo trabajamos</h2>
          <ProcessSection />
        </Reveal>
      </main>

      <Reveal as="section" className="services-section" id="servicios">
        <h2 className="services-section__title">Servicios</h2>
        <ServicesSection />
      </Reveal>

      <Reveal as="section" className="packages-section" id="paquetes">
        <h2 className="packages-section__title">Paquetes de servicio</h2>
        <PackagesSection />
      </Reveal>

      <Reveal as="section" className="cta-section" id="contacto">
        <CtaSection />
      </Reveal>

      <Footer />
      <SocialBar />
    </>
  );
}

export default App;
```

The new `<Reveal as="section" className="services-section" id="servicios">` block sits between `</main>` and the `packages-section` Reveal block — outside `<main>`, as a sibling of Paquetes/CTA (same DOM level, not nested in `.container`), matching where it's positioned in the page order.

- [ ] **Step 3: Replace `web/src/App.css`**

Adds `.services-section` / `.services-section__title`, styled like `.packages-section` / `.packages-section__title` (self-contained `max-width`/`padding`, since — like Paquetes — it lives outside `.container`):

```css
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.hero-section {
  position: relative;
  text-align: center;
  padding: 90px 0 70px;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='60' viewBox='0 0 300 60'%3E%3Cpath d='M0 30 Q 37.5 0 75 30 T 150 30 T 225 30 T 300 30' fill='none' stroke='%23F7E9D4' stroke-width='1.5'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 300px 60px;
  opacity: 0.07;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .hero-section::before {
    animation: wave-drift 40s linear infinite;
  }
}

@keyframes wave-drift {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 300px 0;
  }
}

.hero-section h1,
.hero-section p {
  position: relative;
  z-index: 1;
}

.hero-section h1 {
  font-size: 48px;
  margin-bottom: 16px;
}

.hero-section p {
  font-size: 18px;
}

@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-section h1,
  .hero-section p {
    opacity: 0;
    animation: fade-up 0.6s ease forwards;
  }

  .hero-section h1 {
    animation-delay: 0.05s;
  }

  .hero-section p {
    animation-delay: 0.2s;
  }
}

.work-section {
  padding-bottom: 100px;
}

.work-section h2 {
  font-size: 22px;
  margin-bottom: 28px;
}

.process-section {
  padding-bottom: 100px;
}

.process-section__title {
  font-size: 22px;
  margin-bottom: 28px;
}

.services-section {
  padding: 60px 24px 100px;
}

.services-section__title {
  max-width: 1100px;
  margin: 0 auto 28px;
  font-size: 22px;
  text-align: center;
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

.cta-section {
  padding: 80px 24px;
  text-align: center;
}
```

- [ ] **Step 4: Replace `web/src/index.css`**

Only change: `#servicios` added to the `scroll-margin-top` selector list.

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
  --bg-rgb: 44, 10, 13;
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

html {
  scroll-behavior: auto;
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

#inicio,
#proyectos,
#proceso,
#servicios,
#paquetes,
#contacto {
  scroll-margin-top: 84px;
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

.reveal {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  .reveal--visible {
    opacity: 1;
    transform: none;
  }
}
```

- [ ] **Step 5: Replace `web/src/components/Header.css`**

Only change from the current file: `.site-nav--open`'s `max-height` goes from `300px` to `400px`. This is required because `.site-nav--open`'s max-height was sized for the previous 5-link nav (`~53px` per link × 5 ≈ 265px, fits under 300px) — the nav now has 6 links (~318px), which would silently clip the bottom of the last link ("Contacto") in the mobile dropdown menu without this change.

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  padding: 20px 24px;
  background: transparent;
  border-bottom: 1px solid transparent;
}

@media (prefers-reduced-motion: no-preference) {
  .site-header {
    transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
  }
}

.site-header--scrolled {
  background: rgba(var(--bg-rgb), 0.85);
  border-bottom-color: var(--border);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.site-header__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

@media (prefers-reduced-motion: no-preference) {
  .site-header .brand-lockup__mascot {
    animation: mascot-bob 4s ease-in-out infinite;
  }
}

@keyframes mascot-bob {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

.site-nav {
  display: flex;
  gap: 24px;
}

.site-nav a {
  font-family: var(--sans);
  font-size: 13px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--text-dim);
  transition: color 0.2s ease;
}

.site-nav a:hover {
  color: var(--text);
}

.site-header__toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.site-header__toggle-bar {
  display: block;
  height: 2px;
  background: var(--text);
  border-radius: 1px;
}

@media (max-width: 760px) {
  .site-header__toggle {
    display: flex;
  }

  .site-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    max-height: 0;
    overflow: hidden;
    visibility: hidden;
  }

  .site-nav--open {
    max-height: 400px;
    visibility: visible;
  }

  .site-nav a {
    padding: 16px 24px;
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 760px) and (prefers-reduced-motion: no-preference) {
  .site-nav {
    transition: max-height 0.3s ease, visibility 0.3s ease;
  }
}
```

- [ ] **Step 6: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL.

Expected, scrolling top to bottom: Header (now 6 nav links: Inicio, Proyectos, Cómo trabajamos, Servicios, Paquetes, Contacto) → Hero → Proyectos (2 real cases) → Cómo trabajamos (unchanged 4 steps) → **Servicios** (3 stages — Consultoría / Construcción / Optimización comercial — each with a number, title, subtitle, and bulleted deliverables list, revealing on scroll like its siblings) → Paquetes (unchanged) → CTA (unchanged) → Footer (now 6 nav links, matching header).

Click every header nav link, including the new "Servicios" one: it scrolls smoothly to the Servicios section, landing with its heading clear of the sticky header. Click every footer nav link: same behavior, including "Servicios". Open the mobile hamburger menu (resize below ~760px): all 6 links are visible and fully readable — the last one ("Contacto") is NOT clipped at the bottom of the dropdown. Open devtools, enable "prefers-reduced-motion: reduce", reload: Servicios still reveals immediately with no transition (same as its sibling sections), consistent with the rest of the page.

- [ ] **Step 7: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "Wire Servicios section into the page with nav link and scroll anchor"
```

---

### Task 4: Final verification pass

**Files:** none modified unless stragglers are found.

**Interfaces:** none — this task only verifies the combined output of Tasks 1–3.

- [ ] **Step 1: Production build and lint**

Run:
```bash
cd web
npm run build
npm run lint
```
Expected: both succeed with no errors.

- [ ] **Step 2: Full manual walkthrough**

Run: `cd web && npm run dev`, open the local URL, and check, top to bottom:
- Hero shows the new concept-rector copy.
- Proyectos shows exactly 2 real case cards (Hostería Nantu, Súper Centro Ofertón), no empty third slot, responsive at all widths.
- Servicios section (new) shows 3 stages with correct titles/subtitles/deliverables, matches the source document's content, reveals on scroll consistent with the rest of the page.
- All 6 header nav links AND all 6 footer nav links scroll to the correct section, landing below the sticky header.
- Mobile hamburger menu shows all 6 links without clipping the last one.
- Nothing else on the page changed: Cómo trabajamos, Paquetes, CTA, Footer contact data, pricing — all identical to before this plan.

- [ ] **Step 3: Grep for stray old placeholder copy**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
grep -ril "Próximamente" web/src
grep -ril "primeros casos" web/src
```
Expected: no output (the old placeholder projects copy should be fully gone).

- [ ] **Step 4: Commit any final fixes**

Only if Steps 1–3 turned up something to fix:
```bash
git add -A
git commit -m "Fix remaining brand content update stragglers"
```
