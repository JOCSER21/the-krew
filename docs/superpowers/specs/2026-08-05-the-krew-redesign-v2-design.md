# The Krew — Redesign v2 (New Sections + Animations)

## Context

The Krew site (`web/`) currently has: a logo-only header, a hero, a
"Proyectos" placeholder-cards section, a "Paquetes de servicio" pricing
table, a floating social bar, and no footer. All content is real (real
pricing, real contact links) except the three Proyectos cards, which are
honest "Próximamente" placeholders (no fabricated case studies — an explicit
prior decision that still holds here).

The user asked for an ambitious redesign pass: new sections, animations, and
general polish, with these explicit decisions already made:

- Animation style: **subtle and professional** (fades, slides, smooth
  transitions — no parallax, no aggressive motion).
- Attention: the **whole site** gets equal treatment, not just one section.
- Contact: **direct WhatsApp/email buttons, no form** (no backend, no new
  external service/dependency).
- Social bar: **keep the floating bar AND add a full footer** — not either/or.

This spec covers a UX/visual pass on the existing site, not a content or
business-model change. No new npm dependencies are introduced.

## New sections (in page order)

1. **Header / Nav** — replaces the current logo-only header. Adds anchor
   nav links (Inicio, Proyectos, Cómo trabajamos, Paquetes, Contacto), a
   mobile hamburger menu, and a sticky header that gains a background blur
   + subtle shadow once the page scrolls past the hero. Brand lockup
   (mascot + wordmark) stays exactly as currently implemented.
2. **Hero** — same copy as today. Gains a staggered fade-up entrance on
   load (h1, then p, then nothing else needed — it's a 2-line hero) and a
   subtle animated background texture (a slow-moving wave/line pattern in
   low-opacity cream-on-wine, echoing the wavy texture visible in the
   original brand mockup jpeg).
3. **Proyectos** — unchanged content and structure. Gains scroll-reveal
   (fade + slide-up as the section enters view) and a slightly refined
   hover state (already has hover lift; no new claims added).
4. **Cómo trabajamos** *(new)* — a 4-step process section:
   - **Diagnóstico** — Analizamos tu marca, tu audiencia y tu competencia
     para entender dónde estás parado.
   - **Estrategia** — Diseñamos un plan de contenido y campañas alineado a
     tus objetivos comerciales.
   - **Ejecución** — Producimos, publicamos y gestionamos tus redes con
     consistencia mensual.
   - **Medición** — Reportamos resultados cada mes y ajustamos la
     estrategia según los datos.
   This describes methodology in general terms that match what's already
   real in `packages.js` (diagnóstico, estrategia mensual, reportes) — it
   does not claim specific client results, so it doesn't violate the
   no-fabrication rule established for Proyectos.
5. **Paquetes** — same data (untouched). The accordion switches from an
   instant conditional-render show/hide to a real CSS height transition
   (details panel is always rendered, animated via a `grid-template-rows`
   0fr↔1fr technique — no layout-thrashing JS height measurement needed).
6. **Contacto (CTA)** *(new)* — "¿Listo para hacer crecer tu marca?" with
   two direct buttons: WhatsApp (`https://wa.me/+593992756322`, same
   number as the social bar) and email (`mailto:contacto@thekrewmkt.com`).
   No form, no third-party form service.
7. **Footer** *(new)* — brand lockup (small mascot + wordmark, wine-on-cream
   variant to match the Paquetes section styling), the same nav anchor
   links as the header, a contact list reusing the real links already in
   `SocialBar.jsx` (WhatsApp, Instagram, Facebook, website, email), and a
   copyright line: "© 2026 The Krew. Todos los derechos reservados."

The floating `SocialBar` component is unchanged and stays mounted
independently of the new footer, per the user's explicit choice to keep
both.

## Animation system

- **Scroll-reveal utility**: a small custom hook, `useReveal(options)`,
  wrapping the native `IntersectionObserver` API (no new dependency). It
  returns a ref and a boolean `isVisible`; consuming components apply a
  `.reveal` / `.reveal--visible` class pair for a CSS-driven fade + 16px
  slide-up over ~500ms, `threshold: 0.15`, and fires only once per element
  (re-triggering on scroll-up is not wanted for a "subtle professional"
  feel). Applied consistently to: Proyectos cards, Cómo-trabajamos steps,
  Paquetes rows, and the CTA section.
- **Packages accordion**: real open/close transition via CSS grid-rows
  trick, replacing the current instant show/hide.
- **Header scroll state**: a scroll-position `useEffect` toggles a
  `.site-header--scrolled` class past a small threshold (e.g. 24px),
  driving a CSS transition on background/blur/shadow — no animation
  library needed.
- **Hero entrance**: CSS keyframe fade-up on the two hero elements, staggered
  via `animation-delay`, running once on mount (not scroll-linked, since
  it's above the fold and already visible on load).
- **Header mascot idle motion**: one small, continuous, low-amplitude
  vertical bob (±3px, 4s ease-in-out cycle) — the only "ambient" animation
  on the site, meant to read as a subtle brand touch, not a distraction.
- **Accessibility**: every animation/transition is wrapped so that
  `@media (prefers-reduced-motion: reduce)` disables it — reveal elements
  render immediately visible with no transition, the header mascot bob and
  hero fade-up are removed entirely, and the accordion still opens/closes
  but without an animated transition (instant, matching the current
  pre-redesign behavior).
- **Smooth scroll**: `html { scroll-behavior: smooth }` for anchor nav
  clicks, plus `scroll-margin-top` on each section so the sticky header
  doesn't cover the section heading when a nav link is clicked. Also
  disabled under `prefers-reduced-motion: reduce` (jumps instead of
  scrolling).

## Architecture

New files:

- `web/src/hooks/useReveal.js` — the scroll-reveal hook described above.
- `web/src/components/Header.jsx` / `Header.css` — replaces the current
  inline `<header>` markup in `App.jsx`. Owns nav links, mobile menu state,
  and the scroll-state class toggle.
- `web/src/components/ProcessSection.jsx` / `ProcessSection.css` — the
  "Cómo trabajamos" section.
- `web/src/components/CtaSection.jsx` / `CtaSection.css` — the contact CTA
  section.
- `web/src/components/Footer.jsx` / `Footer.css` — the new footer.

Modified files:

- `web/src/App.jsx` — removes the inline header markup (delegated to
  `Header`), adds `id` attributes to each section for anchor navigation,
  inserts `ProcessSection`, `CtaSection`, and `Footer` in page order, wraps
  Proyectos cards and Paquetes rows with the reveal hook.
- `web/src/index.css` — adds the `.reveal`/`.reveal--visible` utility
  classes, the `prefers-reduced-motion` guard, `scroll-behavior: smooth`,
  and the hero/mascot keyframes.
- `web/src/components/PackagesSection.jsx` / `.css` — accordion markup and
  CSS changed from conditional-render to always-rendered + animated
  grid-rows; pricing/deliverable data itself is untouched.
- `web/src/components/SocialBar.jsx` — untouched (still mounted in
  `App.jsx`, independent of the new `Footer`).

No new npm dependencies. No changes to `LOADING/index.html` (out of scope —
this pass is about the main site).

## Testing

No automated test suite for this project (marketing site, established
convention). Verification is:

- `npm run lint` and `npm run build` after each task.
- Manual browser check: nav links scroll to the right section with the
  header offset correctly accounted for; mobile hamburger menu opens/closes
  and its links work; hero fade-up runs once on load; Proyectos/Cómo
  trabajamos/Paquetes/CTA reveal on scroll and don't re-trigger on
  scroll-up; packages accordion opens/closes smoothly; footer links match
  the social bar's real contact data exactly; toggling
  "prefers-reduced-motion: reduce" in devtools removes all animation
  (reveals show immediately, mascot bob and hero fade-up disabled, smooth
  scroll becomes instant jump, accordion still functions instantly).
