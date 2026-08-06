# The Krew Rebrand — Design

## Context

The existing project is a React/Vite site (`web/`) plus a static loading splash
(`LOADING/index.html`) branded as **KARMA**: dark (`#0a0a0a`) + red (`#ff2d2d`)
punk-agency look, a kaiju mascot, and placeholder/fictional project copy.

The agency has renamed to **The Krew** and provided real brand material in
`web/src/assets/brand/`:

- `LOGO THE Krew.jpeg` / `Servicios Marketing THE KREW.jpeg` — reference
  mockups only (flattened jpegs with background texture), not used directly
  as site assets. They confirm the palette (cream mark on wine background)
  and the real pricing one-pager: real plan names (Impulso / Momentum /
  Tracción), real prices, real deliverables, real contact details.
- `Recurso 1THE KREW LOGO.png` — fox mascot silhouette, **cream** fill,
  transparent background. For use on dark/wine backgrounds.
- `Recurso 3THE KREW LOGO 1.png` — same mascot silhouette, **wine** fill,
  transparent background. For use on light/cream backgrounds.
- `THE KREW_Mesa de trabajo 1.png` — "THE KREW" wordmark, wine fill,
  transparent background, no mascot attached (separate from the icon, so
  they can be laid out independently).

This is a rebrand of an existing, working site — not a new build. Scope is a
content/token/asset swap, not new architecture.

## Scope

- `web/` — the React/Vite app (all components, styles, data).
- `LOADING/index.html` — static splash page (independent, no build step).
- Out of scope: no new pages, no new sections, no backend/CMS.

## Brand assets

- Header logo (on the dark/wine page background): mascot
  `Recurso 1THE KREW LOGO.png` (cream fill) + the wordmark, laid out together
  with flexbox. The wordmark PNG is wine-colored, but since it's a solid
  silhouette on a transparent background, it can be recolored cream with a
  CSS `mask-image` (`background-color` painted through the PNG's alpha
  channel) rather than needing a second wordmark asset.
- Packages / light-section logo (on the cream background): mascot
  `Recurso 3THE KREW LOGO 1.png` (wine fill, used as-is) +
  `THE KREW_Mesa de trabajo 1.png` wordmark (wine, used as-is — no recolor
  needed here).
- Loading-page mascot: use the cream mascot (`Recurso 1...png`) directly in
  the existing bounce animation, replacing `Karma_Kaiju_1.png` /
  `Karma_Kaiju_2.png` — no cropping or background color-matching hacks
  needed since this asset already has a transparent background.
- "Proyectos" cards: drop the kaiju images entirely. Replace with solid-color
  placeholder blocks (no photo) and generic copy (no fabricated case studies,
  no "Kaiju" wording), since no real project images exist yet.
- Old `Karma.png`, `Karma_Kaiju_1.png`, `Karma_Kaiju_2.png`, and the two
  reference jpegs are no longer imported by any component once the new
  assets are wired in (jpegs stay in the folder as reference material but
  are unused by the build, so they don't affect the bundle).

## Palette & typography

New CSS custom properties in `web/src/index.css` (values sampled from the
provided brand images; fine-tuned visually during implementation):

| Token | Old | New |
|---|---|---|
| `--bg` | `#0a0a0a` | `#2C0A0D` (deep wine-black) |
| `--bg-soft` | `#141414` | a slightly lighter wine, e.g. `#3A0F13` |
| `--text` | `#f2f2f2` | `#F7E9D4` (cream) |
| `--accent` | `#ff2d2d` | `#6E1620` (wine/burgundy) |
| `--border` | `#2a2a2a` | derived from wine, low-opacity cream or wine |

The packages section switches to a **light** cream (`~#FDF2E1`) background
with wine text/accents, matching the one-pager's look, instead of staying on
the dark background.

Typography: load **Bebas Neue** (already licensed under `TIPOGRAFIAS/TIPOGRAIA
Bebas_Neue/`) as the `--sans` heading font via `@font-face`, copying the
`.ttf` into `web/src/assets/fonts/`. This replaces the currently-unloaded
`'Archivo Black'` fallback (it was never actually loaded as a webfont, so this
is a real visual change, not just a rename).

## Content updates

- `web/index.html`: `<title>` → `THE KREW`.
- `App.jsx`: header alt text, hero copy — drop Karma-specific phrasing; keep
  structure (headline + subhead + "Proyectos" heading + packages heading).
- `data/packages.js`: replaced with real data from the one-pager —
  - **Impulso** — $260/mes — 8 piezas (4 reels + 4 posts), historias de
    seguimiento, plan de contenido mensual, manejo de FB/IG/TikTok, community
    management básico, reporte mensual.
  - **Momentum** — $360/mes — 12 piezas (8 reels + 4 posts), historias,
    estrategia mensual, manejo de FB/IG/TikTok, community management activo,
    reporte mensual.
  - **Tracción** — $500/mes — 12 piezas (10 reels + 2 posts), historias,
    estrategia mensual (enfoque en captar clientes), manejo de FB/IG/TikTok/
    LinkedIn, community management proactivo, campañas de captación (1/mes),
    reporte de métricas de negocio, nota de +$100 en pauta.
  - This changes the section's framing from "one-time project tiers" to
    "planes mensuales de redes sociales" — matches real business model.
- `SocialBar.jsx`:
  - WhatsApp → `https://wa.me/+593992756322`
  - Instagram → `https://www.instagram.com/the.krew.agcy/` (handle
    `@the.krew.agcy`; using the same URL pattern as the existing Instagram
    link)
  - Facebook → `https://www.facebook.com/profile.php?id=61591612276570`
  - Add website (`https://thekrewmkt.com`) and email
    (`mailto:contacto@thekrewmkt.com`) as two new items in the `links` array,
    reusing the existing icon-link pattern.
  - Share title → `THE KREW`.
- `LOADING/index.html`: this is a standalone static page with its own
  `LOADING/IMG/` folder (separate from `web/src/assets/`), so the new cream
  mascot and wordmark PNGs need to be copied into `LOADING/IMG/` too. Swap
  the logo/mascot image references, update the page background to the wine
  token, `<title>` → `The Krew`.

## Testing

No automated tests exist for this app (it's a marketing site). Verification
is manual:

- Run `npm run dev` in `web/` and check in a browser: header/hero render with
  new logo and colors, Bebas Neue loads and applies to headings, packages
  accordion opens and shows correct real prices/deliverables, social bar
  links open the correct WhatsApp/Instagram/Facebook targets, "Compartir"
  still works.
- Open `LOADING/index.html` directly in a browser and confirm the new mascot
  and background render correctly and the bounce animation still runs.
- Run `npm run lint` in `web/` to catch anything broken by the edits.
