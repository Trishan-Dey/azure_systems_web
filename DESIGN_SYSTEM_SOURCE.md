# Azure Systems — Design System Source

This file records the visual design that the Stitch export defines. Everything
below comes from the export (`azure_systems_*` screens) and from
`azure_systems_design_system.md`. Nothing here is invented.

## 1. Original Stitch source

* Export: latest Google Stitch screens for Azure Systems.
* Screens in the export: Home, About, Team, Projects, CubeSat 3D & Project
  Detail, Research & Innovation, News & Updates, Contact, Surge, Panda, Avride,
  Falcon X, 404, Admin Dashboard.
* Screen links used the Stitch pattern `../<folder>/<Screen>.html`. They now map
  to clean routes. See `conversion-manifest.json`.
* The Admin Dashboard screen is not part of the public site.

## 2. Visual design system

Dark, minimal, cinematic, aerospace inspired. Oversized geometric headlines,
near-black surfaces, hairline borders and selective azure-to-violet light.

## 3. Colour palette

Taken from the Tailwind config in every screen.

| Token | Value |
|---|---|
| void-bg | `#050609` |
| deep-bg | `#0B0D12` |
| panel-surface | `#11141B` |
| surface / surface-low / surface-high | `#11141B` / `#0B0D12` / `#181D27` |
| text-primary / on-surface | `#F2F4F8` |
| text-secondary / on-surface-variant | `#9299A8` |
| azure-accent / primary | `#398BFF` |
| electric-blue / secondary | `#55C7FF` |
| muted-violet / tertiary | `#8271D9` |
| primary-container / on-primary-container | `#102442` / `#D7E2FF` |
| outline / outline-variant | `#2A3142` / `#1A1F2C` |
| success / warning / error | `#34D399` / `#FBBF24` / `#FB7185` |

Logo gradient stops (from the inline SVG): `#079ff4`, `#0875e9`, `#064bc9`.

## 4. Typography

| Role | Family | Size / line / tracking / weight |
|---|---|---|
| display-lg | Outfit | 72 / 76 / -2.2px / 700 |
| display-lg-mobile | Outfit | 32 / 36 / -0.8px / 700 |
| display-md | Outfit | 52 / 58 / -1.4px / 600 |
| display-md-mobile | Outfit | 28 / 34 / -0.6px / 600 |
| headline-lg | Outfit | 36 / 42 / -0.8px / 600 |
| headline-lg-mobile | Outfit | 24 / 30 / -0.4px / 600 |
| headline-md | Outfit | 24 / 30 / -0.3px / 600 |
| title-lg / title-md | Outfit | 20 / 28 and 16 / 24 |
| body-lg / body-md | Ubuntu | 18 / 28 and 15 / 24 |
| label-lg / label-md | Outfit | 14 / 20 and 12 / 16 |
| label-sm / mono-md | Spline Sans Mono | 11 / 16 and 13 / 20 |

Fonts are self-hosted latin subsets of Outfit, Ubuntu, Spline Sans Mono and a
16-icon Material Symbols Outlined subset (Outfit, Ubuntu, Spline Sans Mono,
Material Symbols Outlined). The family names and weights are unchanged; the
source files live in `site-fonts/`.

## 5. Layout, shape and spacing

* 12-column grid, max width 1320px (`max-w-7xl` inside `px-page-margin`).
* Spacing tokens: `gutter-xs` 4, `gutter-sm` 8, `gutter-md` 16, `gutter-lg` 24,
  `gutter-xl` 32, `section` 64, `page-margin` 24.
* Radii: 4, 8, 12, 16, 24, full (pill navigation and status badges).
* Depth comes from tonal surface steps and hairline borders, not from shadows.

## 6. Logo and SVG assets

* `assets/azure-systems-symbol.svg` — the geometric symbol, inline in the export
  as `data:image/svg+xml` (`viewBox="0 0 649 551"`, gradient `#079ff4` →
  `#0875e9` → `#064bc9`). Used as the favicon and as the mark in the header pill.
* `assets/imported-media/azure-systems-logo-primary.svg` — full lock-up with the
  AZURE SYSTEMS wordmark, used in the home dual-logo stage.
* `assets/imported-media/azure-systems-logo-hover.svg` — luminous hover variant of
  the same lock-up.

All three were decoded byte for byte. No logo was redrawn.

## 7. Shared components

* Compact pill header: brand pill, desktop pill navigation, "Collaborate" button,
  mobile menu button. The brand pill always links to `/`.
* Full-screen mobile drawer (`#mobile-nav-drawer`) with focus handling.
* Liquid cursor: `#liquid-cursor-root` with `.cursor-orb` and `.cursor-ring`,
  only for fine pointers and only when reduced motion is off.
* Project cards with hover/focus reveal, status badges, domain tags.
* Team cards: collapsed portrait card expands into a profile panel.
* Filter pills on Projects and News (`aria-pressed` state).
* CubeSat 3D explorer with stage buttons, subsystem inspector and canvas.

## 8. Motion

From the design system tokens used in the pages:

* state change 150ms `cubic-bezier(0.2, 0, 0, 1)`
* surface enter 360ms `cubic-bezier(0.16, 1, 0.3, 1)`
* surface exit 200ms `cubic-bezier(0.3, 0, 1, 1)`

Page-level motion in the export:

* Home: GSAP + ScrollTrigger hero reveal, hero parallax (`yPercent: 14`) and
  `.scroll-reveal` sections; all skipped when `prefers-reduced-motion` is set.
* Liquid cursor with inertial interpolation (orb 0.35, ring 0.14).
* Dual-logo stage with hover reveal and tap/keyboard toggle.
* CubeSat explorer stage transitions and hover-free rotation.
* CSS transitions on cards, borders and buttons (Tailwind classes).

## 9. Responsive decisions found in the source

* Mobile first grids: `grid-cols-1` → `sm:` 2 → `lg:` 12 columns.
* Typography switches to the `-mobile` display sizes below `md`.
* Navigation collapses to the drawer below `lg`.
* `overflow-x-hidden` on `body`; images use `object-cover` with fixed aspect
  frames.
* Hover-only reveals also respond to `:focus-visible` and to a tap toggle
  (`.is-hovered`) for touch screens.

## 10. Conversion notes

* Tailwind is compiled locally into `assets/css/tailwind.css` with the theme in
  `assets/js/tailwind-config.js`. The site makes no request to the Tailwind CDN.
* Five screens had the footer above the header in the export; it now sits at the
  end of the body. No other markup was reordered.
* Inline images were decoded to files; no recompression.
