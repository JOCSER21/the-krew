# Brand Content Update — Design Spec

**Date:** 2026-08-11
**Source:** "THE KREW · Documento de Marca y Modelo de Negocio" (v1, PDF supplied by the user)

## Goal

Bring three pieces of real brand content from the internal brand/business document onto the live site, replacing placeholder or generic copy with content backed by the document: the hero message, the "Proyectos" case studies, and a new "Servicios" section. No visual/animation system changes — this is a content update layered onto the existing React/Vite site (same components, same reduced-motion-safe reveal system, same design tokens).

## Scope

**In scope:**
1. Hero copy (headline + subhead)
2. Proyectos section: replace 3 "Próximamente" placeholder cards with 2 real case-study cards
3. New "Servicios" section (3 stages, each with a deliverables list), inserted between "Cómo trabajamos" and "Paquetes", added to header/footer nav
4. `CardGrid` becomes column-count-agnostic (`auto-fit`) instead of a fixed 3-column grid, needed because Proyectos now has 2 cards instead of 3

**Out of scope (explicitly deferred, confirmed with user):**
- Rewriting existing copy in Paquetes, CTA, Footer, or "Cómo trabajamos" for tone-of-voice alignment — left as-is
- Case-study images for Nantu/Ofertón — cards ship image-less (existing `ContentCard` placeholder style); can be added later without restructuring
- A third Proyectos card ("Portafolio individual de los socios") — the document's third case is not a concrete public-facing case study, so it's omitted; only the two named client cases ship
- Any change to `LOADING/index.html`, pricing, or business data in Footer/CTA/SocialBar

## 1. Hero Copy

`web/src/App.jsx`, the `hero-section`:

```
H1:  Te explicamos el marketing en tu idioma
Sub: Y te mostramos los resultados. Que entiendas lo que pagas y veas lo que produce.
```

Source: document's "Concepto rector" (section 3) + its short-form companion line. Replaces the current "Trabajo que deja huella" / "Agencia de marketing. Contenido, campañas y crecimiento con actitud." No component or CSS changes — same `hero-section` markup, same fade-up entrance animation from the existing redesign.

## 2. Proyectos — Real Case Studies

`web/src/App.jsx`, the `projects` array passed to `CardGrid`. Replace the 3 placeholder entries with exactly these 2, no images:

```js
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
```

Source: document section 10 ("Nuestros casos"). Copy stays grounded in what the document actually states — no invented metrics or outcomes beyond what's documented, per the brand's own tone rule ("cada afirmación fuerte va con un dato").

`ContentCard` already supports image-less cards (`image` prop optional, falls back to `.content-card__placeholder`) — no component changes needed there. No `href` — these aren't linked to a live case-study page.

### CardGrid: column-count-agnostic

`web/src/components/CardGrid.css` currently hardcodes `grid-template-columns: repeat(3, 1fr)` on desktop, which would leave a visible empty third slot with only 2 cards. Change to:

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 28px;
  width: 100%;
}
```

Drop the now-redundant `@media (max-width: 900px)` 2-column override (auto-fit already collapses to 2 columns at that width once cards can't fit 3 across at 280px min). Keep the `@media (max-width: 600px)` single-column override, since `auto-fit` alone wouldn't force full-width single-column at narrow widths this cleanly. This makes the grid correct for 2 cards today and any future card count without another CSS change.

## 3. New "Servicios" Section

### Component

New `web/src/components/ServicesSection.jsx` + `ServicesSection.css`, following the same structural pattern as `ProcessSection` (title lives in `App.jsx`, component owns the grid body) but with 3 columns, each rendering a heading/subtitle plus a bulleted deliverables list instead of one description line.

Data (own array inside the component, same pattern as `ProcessSection`'s `steps` array):

```js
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
```

Source: document section 7 ("Servicios", numbered 9.1–9.3 in the source PDF — a numbering artifact in the original document, not meaningful; the three stages are what matters). Wording lightly tightened for on-page clarity/tone (this is new copy, so the tone-of-voice pass applies), without adding claims the document doesn't make.

### Layout

3-column grid on desktop (`repeat(3, 1fr)`, same responsive breakpoints as `ProcessSection`: 2 columns at ≤900px, 1 column at ≤600px). Each column: number badge (reusing the `--accent`-colored number style from `ProcessSection`), title, subtitle, then a `<ul>` of deliverables styled consistent with the existing `.packages__details ul` list treatment (small text, `--text-dim` color, tight gap).

### Wiring

`web/src/App.jsx`:
- Import `ServicesSection`
- Insert `<Reveal as="section" className="services-section" id="servicios"><h2 className="services-section__title">Servicios</h2><ServicesSection /></Reveal>` between the existing `proceso` Reveal block and the `paquetes` Reveal block
- `App.css` gains `.services-section` / `.services-section__title`, mirroring the existing `.process-section` / `.process-section__title` pattern exactly

`web/src/data/navLinks.js`: insert `{ href: '#servicios', label: 'Servicios' }` between the `#proceso` and `#paquetes` entries — this single shared array already feeds both `Header` and `Footer` (from the prior redesign work), so both navs update from one change.

`web/src/index.css`: the `scroll-margin-top: 84px` selector list gains `#servicios` alongside the other 5 ids.

Final page order: Header → Hero(`#inicio`) → Proyectos(`#proyectos`) → Cómo trabajamos(`#proceso`) → **Servicios(`#servicios`)** → Paquetes(`#paquetes`) → CTA(`#contacto`) → Footer.

Final nav order (Header + Footer, 6 links): Inicio, Proyectos, Cómo trabajamos, Servicios, Paquetes, Contacto.

## Testing / Verification

Same convention as the prior redesign work: `npm run lint`, `npm run build`, and a real-browser manual pass (or Playwright smoke, as used previously) confirming:
- All 6 nav links (header + footer) scroll to the correct section, landing clear of the sticky header
- Servicios section reveals on scroll like its siblings, following the existing reduced-motion pattern (no new animation logic introduced, so this should hold automatically via `Reveal`)
- Proyectos grid renders 2 cards correctly at desktop/tablet/mobile widths with the new `auto-fit` CSS
- No console errors, no stray references to placeholder copy left behind
