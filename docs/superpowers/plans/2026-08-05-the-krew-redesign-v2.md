# The Krew Redesign v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add new sections (nav header, "Cómo trabajamos" process section, contact CTA, footer) and a subtle, professional animation system (scroll-reveal, smooth accordion, entrance effects) to the existing The Krew site, without changing any existing content, pricing, or contact data.

**Architecture:** Pure front-end React/CSS work on the existing Vite app. One new custom hook (`useReveal`) wraps the native `IntersectionObserver` API for scroll-triggered reveals — no new npm dependency. Every animation follows one consistent accessibility pattern: the CSS baseline (no media query) is always the fully-visible, non-animated, instant state; a `@media (prefers-reduced-motion: no-preference)` block is what *adds* the animation. This fails safe by default instead of relying on a `reduce` query to strip animations away.

**Tech Stack:** Same as the existing app — React 19 + Vite, plain CSS with custom properties, no animation library, no test runner. Verification is `npm run lint`, `npm run build`, and manual browser checks (established convention for this project).

## Global Constraints

- No new npm dependencies. No new external services (no form backend).
- No automated test suite exists and none is being added.
- Every animation/transition must follow the "reduced-motion is the default, motion is additive under `prefers-reduced-motion: no-preference`" pattern described above — this is the spec's explicit accessibility requirement, not optional polish.
- Real business data (WhatsApp `https://wa.me/+593992756322`, Instagram `https://www.instagram.com/the.krew.agcy/`, Facebook `https://www.facebook.com/profile.php?id=61591612276570`, website `https://thekrewmkt.com`, email `mailto:contacto@thekrewmkt.com`) must be reused byte-for-byte in the new Footer and CTA section — do not retype from memory, copy from `web/src/components/SocialBar.jsx`.
- The "Cómo trabajamos" process copy is fixed by the spec (verbatim, given in Task 3) — general methodology description, not a fabricated claim about specific results. Do not embellish it with invented statistics or client outcomes.
- `LOADING/index.html` is explicitly out of scope for this plan.
- Footer copyright year is **2026** (matches the current date), fixed text: "© 2026 The Krew. Todos los derechos reservados."

---

### Task 1: Scroll-reveal foundation (`useReveal` hook, `Reveal` component, global CSS)

**Files:**
- Create: `web/src/hooks/useReveal.js`
- Create: `web/src/components/Reveal.jsx`
- Modify: `web/src/index.css` (full file — current content is 60 lines, reproduced in full below)

**Interfaces:**
- Produces: `useReveal()` — no arguments, returns `[ref, isVisible]` where `ref` must be attached to the DOM node to observe and `isVisible` is a boolean that starts `false` and becomes `true` (permanently) once the node is 15% in view, or immediately if the user has `prefers-reduced-motion: reduce`.
- Produces: `<Reveal as="section" className="foo" id="bar">...</Reveal>` — renders `as` (default `'div'`) with the classes `reveal` (+ `reveal--visible` once visible) merged with any `className` passed in, and forwards every other prop (e.g. `id`) to the rendered element.
- Produces global CSS classes `.reveal` / `.reveal--visible`, plus new token `--bg-rgb` on `:root`, consumed by Tasks 2 and 6.

- [ ] **Step 1: Create `web/src/hooks/useReveal.js`**

```js
import { useEffect, useRef, useState } from 'react';

export function useReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}
```

- [ ] **Step 2: Create `web/src/components/Reveal.jsx`**

```jsx
import { useReveal } from '../hooks/useReveal';

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, isVisible] = useReveal();
  const classes = ['reveal', className, isVisible ? 'reveal--visible' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 3: Replace `web/src/index.css`**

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

- [ ] **Step 4: Lint and build check**

Run: `cd web && npm run lint && npm run build`
Expected: no errors. (Nothing renders `Reveal` yet — this task only adds the capability. `npm run build` will succeed as long as there are no syntax errors; `Reveal.jsx` and `useReveal.js` won't be flagged as unused since Vite/ESLint don't error on unimported files that aren't part of the entry graph — they simply won't appear in the bundle yet, which is expected at this point in the plan.)

- [ ] **Step 5: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/hooks/useReveal.js web/src/components/Reveal.jsx web/src/index.css
git commit -m "Add scroll-reveal hook, Reveal wrapper, and reduced-motion-safe animation foundation"
```

---

### Task 2: Header — nav, mobile menu, scroll state, brand mark

**Files:**
- Create: `web/src/components/BrandMark.jsx`
- Create: `web/src/components/BrandMark.css`
- Create: `web/src/components/Header.jsx`
- Create: `web/src/components/Header.css`
- Modify: `web/src/App.jsx` (full file, currently 60 lines)
- Modify: `web/src/App.css` (full file, currently 73 lines)

**Interfaces:**
- Consumes: `--bg-rgb`, `--border`, `--text`, `--text-dim`, `--sans` tokens (Task 1); `mascot-cream.png` and `wordmark-wine.png` assets (already in `web/src/assets/brand/` from the earlier rebrand plan).
- Produces: `<BrandMark as="a" href="#inicio">` — renders the mascot + masked wordmark lockup (identical markup/CSS to what currently lives inline in `App.jsx`/`App.css`, just extracted into its own component so `Header` and the later `Footer` — Task 5 — can both use it without duplicating the mask-image CSS). `as` defaults to `'div'`; any other props (e.g. `href`, `onClick`) are forwarded to the rendered tag.
- Produces: `<Header />` — a self-contained sticky nav header (no props). Internally manages its own `scrolled` and `menuOpen` state; nothing external needs to reach into it.
- Note: `Header`'s nav links point at `#inicio`, `#proyectos`, `#proceso`, `#paquetes`, `#contacto`. Those ids don't exist on any section yet (Task 6 adds them) — clicking a nav link right after this task just appends a harmless `#anchor` to the URL with no scroll effect. Full nav-scroll verification happens in Task 6; this task verifies the header's own behavior (renders, mobile menu opens/closes, scroll state toggles, mascot bob animates).

- [ ] **Step 1: Create `web/src/components/BrandMark.jsx`**

```jsx
import mascotCream from '../assets/brand/mascot-cream.png';
import './BrandMark.css';

export default function BrandMark({ as: Tag = 'div', ...rest }) {
  return (
    <Tag className="brand-lockup" {...rest}>
      <img src={mascotCream} className="brand-lockup__mascot" alt="" />
      <span className="brand-lockup__wordmark" role="img" aria-label="THE KREW" />
    </Tag>
  );
}
```

- [ ] **Step 2: Create `web/src/components/BrandMark.css`**

This is the mascot + wordmark CSS currently living in `App.css`, moved here verbatim with one addition (`text-decoration: none`, needed now that `Header` renders it as a clickable `<a>`):

```css
.brand-lockup {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.brand-lockup__mascot {
  height: 40px;
  width: auto;
  display: block;
}

.brand-lockup__wordmark {
  display: block;
  width: 120px;
  aspect-ratio: 2526 / 1096;
  background-color: var(--text);
  -webkit-mask-image: url('../assets/brand/wordmark-wine.png');
  mask-image: url('../assets/brand/wordmark-wine.png');
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: left center;
  mask-position: left center;
}
```

- [ ] **Step 3: Create `web/src/components/Header.jsx`**

```jsx
import { useEffect, useState } from 'react';
import BrandMark from './BrandMark';
import './Header.css';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-header__inner">
        <BrandMark as="a" href="#inicio" onClick={() => setMenuOpen(false)} />

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="site-header__toggle-bar" />
          <span className="site-header__toggle-bar" />
          <span className="site-header__toggle-bar" />
        </button>

        <nav
          id="site-nav"
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          aria-label="Navegación principal"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 4: Create `web/src/components/Header.css`**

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
  }

  .site-nav--open {
    max-height: 300px;
  }

  .site-nav a {
    padding: 16px 24px;
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 760px) and (prefers-reduced-motion: no-preference) {
  .site-nav {
    transition: max-height 0.3s ease;
  }
}
```

- [ ] **Step 5: Replace `web/src/App.jsx`**

```jsx
import Header from './components/Header';
import CardGrid from './components/CardGrid';
import PackagesSection from './components/PackagesSection';
import SocialBar from './components/SocialBar';
import './App.css';

const projects = [
  {
    id: 'branding',
    tag: 'Branding',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    id: 'social-media',
    tag: 'Social Media',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    id: 'diseno-web',
    tag: 'Diseño Web',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
];

function App() {
  return (
    <>
      <Header />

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

- [ ] **Step 6: Replace `web/src/App.css`**

This removes the old inline `.site-header` / `.brand-lockup*` rules (now owned by `Header.css` / `BrandMark.css`) and adds the hero fade-up entrance animation plus the subtle animated wave-line background texture behind the hero (a low-opacity cream SVG pattern, slowly drifting sideways):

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

- [ ] **Step 7: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL.
Expected: sticky header at the top with the mascot+wordmark on the left, nav links on the right (desktop width) or a hamburger icon (narrow width, e.g. resize below ~760px or use devtools device toolbar). Scrolling down ~24px+ gives the header a blurred dark background and bottom border; scrolling back to the very top removes it. The header mascot bobs gently and continuously. Clicking the hamburger opens a dropdown with all 5 nav links; clicking a link (or the logo) closes the menu (it won't scroll anywhere meaningful yet — that's expected, see Task 6). Hero text still fades up once on page load, and a faint cream wavy-line pattern is visible behind the hero text, slowly drifting sideways (barely noticeable — that's the point).

- [ ] **Step 8: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 9: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add -A
git commit -m "Add sticky nav header with mobile menu and mascot bob animation"
```

---

### Task 3: "Cómo trabajamos" process section

**Files:**
- Create: `web/src/components/ProcessSection.jsx`
- Create: `web/src/components/ProcessSection.css`

**Interfaces:**
- Consumes: `--accent`, `--text-dim`, `--sans` tokens (existing, unchanged).
- Produces: `<ProcessSection />` — no props, renders the 4-step methodology grid. Consumed by Task 6 (`App.jsx` wires it in, with its own `<h2>` title in `App.jsx`, matching the existing pattern where `PackagesSection` doesn't own its own title either).
- This component is not rendered anywhere until Task 6 — verification here is lint/build only, full visual check happens in Task 6.

- [ ] **Step 1: Create `web/src/components/ProcessSection.jsx`**

```jsx
import './ProcessSection.css';

const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Analizamos tu marca, tu audiencia y tu competencia para entender dónde estás parado.',
  },
  {
    number: '02',
    title: 'Estrategia',
    description:
      'Diseñamos un plan de contenido y campañas alineado a tus objetivos comerciales.',
  },
  {
    number: '03',
    title: 'Ejecución',
    description:
      'Producimos, publicamos y gestionamos tus redes con consistencia mensual.',
  },
  {
    number: '04',
    title: 'Medición',
    description:
      'Reportamos resultados cada mes y ajustamos la estrategia según los datos.',
  },
];

export default function ProcessSection() {
  return (
    <div className="process">
      {steps.map((step) => (
        <div className="process__step" key={step.number}>
          <span className="process__number">{step.number}</span>
          <h3 className="process__title">{step.title}</h3>
          <p className="process__description">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `web/src/components/ProcessSection.css`**

```css
.process {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
}

.process__step {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.process__number {
  font-family: var(--sans);
  font-size: 32px;
  color: var(--accent);
}

.process__title {
  font-size: 18px;
}

.process__description {
  font-size: 14px;
  color: var(--text-dim);
}

@media (max-width: 900px) {
  .process {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .process {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Lint and build check**

Run: `cd web && npm run lint && npm run build`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/components/ProcessSection.jsx web/src/components/ProcessSection.css
git commit -m "Add Cómo trabajamos process section component"
```

---

### Task 4: Contact CTA section

**Files:**
- Create: `web/src/components/CtaSection.jsx`
- Create: `web/src/components/CtaSection.css`

**Interfaces:**
- Consumes: `--accent`, `--text`, `--text-dim`, `--border`, `--sans` tokens (existing, unchanged). Reuses the real WhatsApp/email links from `web/src/components/SocialBar.jsx` — copy them exactly (`https://wa.me/+593992756322`, `mailto:contacto@thekrewmkt.com`).
- Produces: `<CtaSection />` — no props, fully self-contained (title, subtitle, and both buttons all live inside this component, unlike `ProcessSection`/`PackagesSection` whose titles live in `App.jsx` — this is deliberate: the CTA is one cohesive promotional unit, not a "heading + list of items" pattern). Consumed by Task 6.
- Not rendered anywhere until Task 6 — verification here is lint/build only.

- [ ] **Step 1: Create `web/src/components/CtaSection.jsx`**

```jsx
import './CtaSection.css';

export default function CtaSection() {
  return (
    <div className="cta">
      <h2 className="cta__title">¿Listo para hacer crecer tu marca?</h2>
      <p className="cta__subtitle">
        Escríbenos y armamos juntos el plan que tu negocio necesita.
      </p>
      <div className="cta__actions">
        <a
          className="cta__button cta__button--whatsapp"
          href="https://wa.me/+593992756322"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escríbenos por WhatsApp
        </a>
        <a className="cta__button cta__button--email" href="mailto:contacto@thekrewmkt.com">
          Escríbenos por email
        </a>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create `web/src/components/CtaSection.css`**

```css
.cta {
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.cta__title {
  font-size: 32px;
}

.cta__subtitle {
  font-size: 16px;
}

.cta__actions {
  display: flex;
  gap: 16px;
  margin-top: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.cta__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  border-radius: 4px;
  font-family: var(--sans);
  letter-spacing: 0.5px;
  text-decoration: none;
}

@media (prefers-reduced-motion: no-preference) {
  .cta__button {
    transition: transform 0.2s ease;
  }

  .cta__button:hover {
    transform: translateY(-2px);
  }
}

.cta__button--whatsapp {
  background: var(--accent);
  color: #fff;
}

.cta__button--email {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
}
```

- [ ] **Step 3: Lint and build check**

Run: `cd web && npm run lint && npm run build`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/components/CtaSection.jsx web/src/components/CtaSection.css
git commit -m "Add contact CTA section component"
```

---

### Task 5: Footer

**Files:**
- Create: `web/src/components/Footer.jsx`
- Create: `web/src/components/Footer.css`

**Interfaces:**
- Consumes: `BrandMark` component (Task 2) — reused as-is, with a size override scoped under `.site-footer`. Reuses the exact real contact links from `SocialBar.jsx` (WhatsApp, Instagram, Facebook, website, email — copy exactly, do not retype from memory).
- Produces: `<Footer />` — no props, fully self-contained. Consumed by Task 6.
- Not rendered anywhere until Task 6 — verification here is lint/build only.

- [ ] **Step 1: Create `web/src/components/Footer.jsx`**

```jsx
import BrandMark from './BrandMark';
import './Footer.css';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#contacto', label: 'Contacto' },
];

const contactLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/+593992756322' },
  { label: 'Instagram', href: 'https://www.instagram.com/the.krew.agcy/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61591612276570' },
  { label: 'thekrewmkt.com', href: 'https://thekrewmkt.com' },
  { label: 'contacto@thekrewmkt.com', href: 'mailto:contacto@thekrewmkt.com' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <BrandMark />

        <nav className="footer-nav" aria-label="Navegación de pie de página">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <ul className="footer-contact">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="site-footer__copyright">© 2026 The Krew. Todos los derechos reservados.</p>
    </footer>
  );
}
```

- [ ] **Step 2: Create `web/src/components/Footer.css`**

```css
.site-footer {
  border-top: 1px solid var(--border);
  padding: 48px 24px 28px;
}

.site-footer__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
}

.site-footer .brand-lockup__mascot {
  height: 32px;
}

.site-footer .brand-lockup__wordmark {
  width: 96px;
}

.footer-nav,
.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-nav a,
.footer-contact a {
  font-size: 14px;
  color: var(--text-dim);
  text-decoration: none;
}

.footer-nav a:hover,
.footer-contact a:hover {
  color: var(--text);
}

.site-footer__copyright {
  max-width: 1100px;
  margin: 32px auto 0;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-dim);
  text-align: center;
}

@media (max-width: 600px) {
  .site-footer__inner {
    flex-direction: column;
    gap: 24px;
  }
}
```

- [ ] **Step 3: Lint and build check**

Run: `cd web && npm run lint && npm run build`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/components/Footer.jsx web/src/components/Footer.css
git commit -m "Add site footer with nav links and real contact data"
```

---

### Task 6: Wire everything into App.jsx — anchors, reveals, final page order

**Files:**
- Modify: `web/src/App.jsx` (full file — current content is the Task 2 version, 46 lines)
- Modify: `web/src/App.css` (full file — current content is the Task 2 version, 66 lines)

**Interfaces:**
- Consumes: `Reveal` (Task 1), `ProcessSection` (Task 3), `CtaSection` (Task 4), `Footer` (Task 5) — all imported and rendered for the first time here. `Header` (Task 2) is already wired in from the previous task and is untouched by this one.
- Produces: the 5 nav-target ids (`inicio`, `proyectos`, `proceso`, `paquetes`, `contacto`) that `Header`'s and `Footer`'s nav links point at — this is what makes those links actually scroll to the right place.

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
    id: 'branding',
    tag: 'Branding',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    id: 'social-media',
    tag: 'Social Media',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
  {
    id: 'diseno-web',
    tag: 'Diseño Web',
    title: 'Próximamente',
    description: 'Los primeros casos de The Krew están en construcción.',
  },
];

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <section className="hero-section" id="inicio">
          <h1>Trabajo que deja huella</h1>
          <p>Agencia de marketing. Contenido, campañas y crecimiento con actitud.</p>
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

- [ ] **Step 2: Replace `web/src/App.css`**

Adds `.process-section` / `.process-section__title` (mirroring the existing `.work-section` pattern exactly) and `.cta-section`:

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

- [ ] **Step 3: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL.
Expected, scrolling top to bottom: Header → Hero (fades up once) → Proyectos (fades/slides up as it enters view, stays visible on scrolling back up) → Cómo trabajamos (4 steps, same reveal behavior) → Paquetes (cream section, same reveal behavior, accordions and hover badges still work) → CTA ("¿Listo para hacer crecer tu marca?" with two buttons, same reveal behavior) → Footer (brand mark, nav links, contact list, copyright) → floating SocialBar still present in the bottom-right corner.

Click every header nav link: each one scrolls smoothly to its section, landing with the section's heading clear of the sticky header (not hidden underneath it). Click every footer nav link: same behavior. Open devtools, enable "prefers-reduced-motion: reduce" (Rendering tab in Chrome), reload: all reveals show immediately with no transition, hero text shows immediately with no fade, the hero background wave pattern stops drifting (a static faint texture is fine, motion is not), mascot stops bobbing, and clicking a nav link jumps instantly instead of smooth-scrolling.

- [ ] **Step 4: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 5: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add -A
git commit -m "Wire process/CTA/footer sections into App.jsx with scroll anchors and reveals"
```

---

### Task 7: Animated packages accordion

**Files:**
- Modify: `web/src/components/PackagesSection.jsx` (full file, currently 61 lines)
- Modify: `web/src/components/PackagesSection.css` (full file, currently 217 lines)

**Interfaces:**
- Consumes: nothing new. This task only changes how the existing accordion opens/closes — the `openId` state logic, pricing data, and badge markup are untouched.
- Produces: no new interface — `PackagesSection` remains a no-props component.

- [ ] **Step 1: Replace `web/src/components/PackagesSection.jsx`**

The only change from the current file is the details block: it's now always rendered (never unmounted), with an `--open` modifier class instead of a conditional `{isOpen && ...}`, plus `aria-hidden` so screen readers correctly skip it while closed (this became necessary now that it's always in the DOM instead of removed when closed).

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
              <span className="packages__badge-mark" role="img" aria-label="" />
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

            <div
              className={`packages__details${isOpen ? ' packages__details--open' : ''}`}
              aria-hidden={!isOpen}
            >
              <ul>
                {pkg.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Replace `web/src/components/PackagesSection.css`**

The only functional change is the `.packages__details` block: it switches from a fixed-padding always-visible box to a `grid-template-rows` 0fr↔1fr animated container. The padding moves from `.packages__details` itself onto its `ul` child — this is required by the technique (padding on the animated grid container itself would prevent it from ever fully collapsing to zero height). Everything else in the file (badge positioning, colors, etc. — already fixed in a previous pass) is unchanged.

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
  z-index: 1;
  border-bottom: 1px solid rgba(44, 10, 13, 0.12);
}

.packages__item:hover {
  z-index: 2;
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
  display: grid;
  grid-template-rows: 0fr;
  background: rgba(44, 10, 13, 0.03);
}

@media (prefers-reduced-motion: no-preference) {
  .packages__details {
    transition: grid-template-rows 0.35s ease;
  }
}

.packages__details--open {
  grid-template-rows: 1fr;
}

.packages__details ul {
  margin: 0;
  padding: 0 24px 24px 24px;
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.packages__details li {
  font-size: 14px;
  color: var(--ink-dim);
}

/* Floating badge: only appears while hovering its own row. Opens
   downward (not upward) so it overlaps the row below it — never the
   head labels or the page background above the section. */
.packages__badge {
  position: absolute;
  top: calc(100% + 14px);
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
  bottom: 100%;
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
  display: block;
  width: 22px;
  aspect-ratio: 578 / 466;
  background-color: currentColor;
  -webkit-mask-image: url('../assets/brand/mascot-wine.png');
  mask-image: url('../assets/brand/mascot-wine.png');
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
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

- [ ] **Step 3: Verify in the browser**

Run: `cd web && npm run dev`, open the local URL, scroll to Paquetes.
Expected: clicking a package row smoothly expands the deliverables list open (not an instant snap), and clicking it again smoothly collapses it. Multiple packages can still only have one open at a time (existing `openId` behavior, unchanged). With `prefers-reduced-motion: reduce` enabled in devtools, the accordion still opens/closes correctly, just instantly instead of animated.

Note: `mascot-wine.png` is imported here (`import mascotWine from '../assets/brand/mascot-wine.png';`) — this import already existed before this task and is unchanged; do not remove it.

- [ ] **Step 4: Lint check**

Run: `cd web && npm run lint`
Expected: no errors.

- [ ] **Step 5: Commit**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
git add web/src/components/PackagesSection.jsx web/src/components/PackagesSection.css
git commit -m "Animate the packages accordion open/close with a reduced-motion-safe transition"
```

---

### Task 8: Final verification pass

**Files:** none modified unless stragglers are found.

**Interfaces:** none — this task only verifies the combined output of Tasks 1–7.

- [ ] **Step 1: Production build and lint**

Run:
```bash
cd web
npm run build
npm run lint
```
Expected: both succeed with no errors (build success also confirms every new asset/import resolves correctly).

- [ ] **Step 2: Full manual walkthrough**

Run: `cd web && npm run dev`, open the local URL, and check, top to bottom:
- Header is sticky, gains a blurred background after scrolling, mascot bobs continuously, mobile hamburger menu works below ~760px width.
- All 5 header nav links AND all 5 footer nav links scroll to the correct section, landing below the sticky header (not hidden under it).
- Hero fades up once on load.
- Proyectos, Cómo trabajamos, Paquetes, and the CTA section each fade/slide into view on first scroll past them, and do NOT re-trigger when scrolling back up past them again.
- Packages accordion opens/closes with a smooth height animation; hover badges still show correctly positioned (from the earlier badge-position fix) with the correct mascot icon color on all three variants.
- CTA section's two buttons open WhatsApp and the email client respectively with the correct real addresses.
- Footer's contact links match `SocialBar.jsx`'s real data exactly (same 5 links, same URLs).
- Enable `prefers-reduced-motion: reduce` in devtools (Chrome: Rendering tab → "Emulate CSS media feature prefers-reduced-motion"), reload, and confirm: reveals show immediately with no animation, hero text shows immediately, the hero background wave pattern is static (no drift), mascot stops bobbing, nav-link clicks jump instantly instead of smooth-scrolling, header still gains/loses its scrolled background (that's a color/blur transition, not motion — leaving it animated under reduced-motion is fine, but if you want to double-check: it should still transition, since a color fade is not the kind of motion `prefers-reduced-motion` is meant to suppress), and the packages accordion still opens/closes (instantly).

- [ ] **Step 3: Grep for stray old-brand or broken references**

```bash
cd "C:\Users\USUARIO\Desktop\KARMA"
grep -ril "karma" web/src
grep -ril "kaiju" web/src
```
Expected: no output. (This plan doesn't touch branding, but it's a cheap sanity check after 7 tasks of edits across shared files like `App.jsx`/`App.css`.)

- [ ] **Step 4: Commit any final fixes**

Only if Steps 1–3 turned up something to fix:
```bash
git add -A
git commit -m "Fix remaining redesign v2 stragglers"
```
