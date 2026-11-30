---
name: Haute Beauté Editorial
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede9'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#4d4541'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#7f7570'
  outline-variant: '#d0c4be'
  surface-tint: '#615e5c'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1d1b1a'
  on-primary-container: '#878381'
  inverse-primary: '#cbc5c3'
  secondary: '#7e544b'
  on-secondary: '#ffffff'
  secondary-container: '#ffc8bc'
  on-secondary-container: '#7b5148'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#390b05'
  on-tertiary-container: '#b97163'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e7e1df'
  primary-fixed-dim: '#cbc5c3'
  on-primary-fixed: '#1d1b1a'
  on-primary-fixed-variant: '#494645'
  secondary-fixed: '#ffdad3'
  secondary-fixed-dim: '#f0baae'
  on-secondary-fixed: '#30130d'
  on-secondary-fixed-variant: '#633d35'
  tertiary-fixed: '#ffdad3'
  tertiary-fixed-dim: '#ffb4a6'
  on-tertiary-fixed: '#390b05'
  on-tertiary-fixed-variant: '#70362a'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
typography:
  display-hero:
    fontFamily: Bodoni Moda
    fontSize: 5.5rem
    fontWeight: '400'
    lineHeight: 5.75rem
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Bodoni Moda
    fontSize: 3rem
    fontWeight: '400'
    lineHeight: 3.25rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 3.5rem
    fontWeight: '400'
    lineHeight: 3.75rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 2.25rem
    fontWeight: '400'
    lineHeight: 2.5rem
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 2.25rem
    fontWeight: '400'
    lineHeight: 2.75rem
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Bodoni Moda
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: 2rem
    letterSpacing: 0em
  editorial-quote:
    fontFamily: Bodoni Moda
    fontSize: 1.75rem
    fontWeight: '400'
    lineHeight: 2.5rem
    letterSpacing: 0em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.125rem
    fontWeight: '300'
    lineHeight: 1.875rem
    letterSpacing: 0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.9375rem
    fontWeight: '300'
    lineHeight: 1.625rem
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.375rem
    letterSpacing: 0.02em
  label-uppercase:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.18em
  label-price:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: 1.25rem
    letterSpacing: 0.1em
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.5rem
  margin-desktop: 4rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.5rem
  space-lg: 2.5rem
  space-xl: 4.5rem
---

## Brand & Style

This design system embodies the disciplined elegance of heritage fashion monographs and prestigious artisanal beauty ateliers. Drawing aesthetic lineage from Parisian haute couture glossies and sensory apothecary design, the visual language balances monastic restraint with sensory indulgence. 

The aesthetic style is **Architectural Editorial Minimalism**:
- **Atmosphere:** Archival, tactile, composed, deliberate. Every element occupies space with intentional stillness.
- **Visual Tenets:** Museum-grade negative space, fine-gauge structural hairline framing, disciplined typographic hierarchy, and asymmetric balance over programmatic symmetry.
- **Emotional Signature:** Intimacy, elevated craftsmanship, and quiet authority. Never urgent, promotional, or cluttered.

## Colors

The palette references raw stone, pressed powders, aged parchment, and mineral pigments:

- **Primary Noir (`#141211`):** Deep obsidian noir. Used for definitive typography, primary CTA surfaces, crisp structural hairlines, and high-impact framing.
- **Deep Espresso (`#2A2523`):** Secondary structural dark tone. Used for subtext, secondary button outlines, and nuanced contrast where absolute black is too abrasive.
- **Blush / Dusty Rose (`#D9A59A`):** The primary warm accent. Evokes delicate complexion washes, powdered pigments, and editorial tint highlights. Used sparingly on focal indicators, active steps, and refined status pins.
- **Muted Terracotta (`#9E5A4D`):** Rich earth accent for editorial callouts, seasonal collection flags, and interactive hover states.
- **Alabaster Canvas (`#FAF7F2`):** Primary background substrate. A luminous, warm-tinted ivory paper finish that avoids the sterile glare of synthetic white.
- **Soft Limestone (`#F2ECE4`) & Cashmere Sand (`#E7DFD5`):** Secondary and tertiary tier foundations for product bays, modular drawers, and inset galleries.
- **Champagne Hairline (`#E4DCD3`):** 1px structural dividing lines across grid coordinates.

## Typography

Typographic hierarchy relies on the high-contrast pairing of an authoritative Italian high-fashion serif (`Bodoni Moda`) and an airy, geometric sans-serif (`Plus Jakarta Sans`).

- **Italic Inflections:** In display headlines, wrap contextual emphasis words in `Bodoni Moda Italic` (e.g., *La Crème*, *L'Élixir*) to infuse editorial cadence.
- **Labels & Micro-Data:** Product categories, notes (Top, Heart, Base), volume notations (e.g., 50 ML / 1.7 FL. OZ.), and currency prices must strictly use `label-uppercase` or `label-price` with `text-transform: uppercase` and expanded tracking (`letter-spacing: 0.1em` to `0.18em`).
- **Body Styling:** Body copy favors light weights (`300`) with generous line-heights to sustain an open, unhurried, bookish cadence across columns.

## Layout & Spacing

The layout is structured around an asymmetric 12-column architectural grid inspired by print broadsheets and gallery lookbooks:

- **Desktop (1024px+):** 12-column fluid grid, `4rem` outer margin, `2.5rem` gutter. Product presentations often occupy asymmetrical configurations (e.g., 7-column portrait imagery offset against a 5-column typographic narrative).
- **Tablet (768px - 1023px):** 8-column grid, `2.5rem` outer margins, `1.5rem` gutter. Visuals and copy trade off in alternate rhythms.
- **Mobile (<768px):** 4-column grid, `1.5rem` outer margins, `1rem` gutter. Multi-column grids compress into layered stacked compositions framed with hairline horizontal rules.
- **Asymmetric Offsets & Overlays:** Editorial modules break symmetry using negative margins (e.g., an ingredient profile block overlapping the lower edge of a portrait bottle crop by `2.5rem`).
- **Dividers:** Distinct content tiers are separated by uninterrupted `1px` hairlines (`#E4DCD3`) stretching across entire column segments.

## Elevation & Depth

This design system rejects synthetic drop-shadows, blurred floating elevations, and heavy dimensional skeuomorphism. Depth is achieved via **Architectural Tiers and Surface Layering**:

- **Subtle Surface Shifting:** Ground level sits on Alabaster (`#FAF7F2`). Secondary content regions (swatch selectors, ingredient drawers, cart drawers) elevate by transitioning to Limestone Beige (`#F2ECE4`) or Cashmere Sand (`#E7DFD5`).
- **Hairline Boundaries:** Containment and separation are dictated exclusively by `1px` solid hairlines tinted in `#E4DCD3`.
- **Translucent Overlays:** When modular slide-overs or quick-discovery drawers engage, use an opaque backdrop fill of `#141211` at `25%` opacity, or a frosted ivory glass surface using `rgba(250, 247, 242, 0.88)` with a `12px` backdrop blur for quick-view panels.
- **Tactile Shadows (Strictly Reserved):** Floating navigation bars or modal dialogs, if requiring detachment, use an ultra-diffused, ambient shadow: `box-shadow: 0 20px 40px -15px rgba(20, 18, 17, 0.06)`. No harsh edges or dark cast shadows.

## Shapes

This design system adheres to a strict **Sharp (`0`)** shape philosophy:

- **Corner Radii:** Strictly `0px` (`border-radius: 0`). Generic pill shapes and softened rounded rectangles are forbidden.
- **Geometry:** Buttons, cards, form inputs, dialogs, image frames, and tags retain razor-sharp perpendicular corners, reflecting the physical architecture of luxury packaging boxes, perfume coffrets, and parchment placards.
- **Exceptions:** Physical circular elements are permitted only when representing physical realities: circular cosmetic shade swatches, radial pan testers, or circular step paginators (`rounded-full`). All UI containers remain architectural polygons.

## Components

### Buttons
- **Primary:** Obsidian solid background (`#141211`), warm ivory text (`#FAF7F2`), zero border-radius. Padding: `1rem 2.25rem`. Label style: `label-uppercase`. Interactive state: shifts to `#2A2523` on hover with a transition of `250ms ease`.
- **Secondary (Hairline):** Transparent background, `1px` solid border (`#141211`), obsidian text. Interactive state: fills with `#141211`, text turns `#FAF7F2`.
- **Ghost Editorial:** Text-only with a micro-gap underline: `1px` border-bottom offset by `4px`. Hover causes the underline to transition smoothly from `#141211` to `#D9A59A`.

### Product Cards
- Flat presentation without shadows or rounded corners.
- **Visual Container:** Soft background fill (`#F2ECE4`) framing the bottle or vessel with generous inner breathing room (`space-lg`). Aspect ratios: 3:4 portrait or 4:5 vertical crop.
- **Metadata Layout:** Left-aligned or center-aligned serif product title (`headline-sm`), preceded by an uppercase category note in `#9E5A4D` (`label-uppercase`), followed by price in `label-price`.
- **Divider Treatment:** Products in catalogue listings sit inside a continuous grid separated by `1px` `#E4DCD3` horizontal and vertical borders (a broadsheet grid layout).

### Form Inputs & Selectors
- Single horizontal hairline base border (`1px solid #141211` or `#E4DCD3`) without outer enclosing boxes, or fully encased `1px` architectural rectangles.
- Background: completely transparent or tinted with `#F7F4EF`.
- Focus State: the `1px` border shifts cleanly to `#141211`; no glow, halo, or offset rings.
- Floating / Header Labels: `label-uppercase` positioned above the input field.

### Swatches & Micro-Badges
- **Cosmetics Shade Swatch:** Pure circles (`24px` to `32px` diameter) with a `1px` border separated by a `2px` white space ring when active (`outline: 1px solid #141211; outline-offset: 2px`).
- **Badges:** Sharp rectangular placards with `0.25rem 0.5rem` padding, `1px` solid border (`#141211` or `#D9A59A`), text rendered in `label-uppercase`.

### Accordions & Information Drawers (Ingredients, Ritual, Scent Notes)
- Framed by top and bottom `1px` hairlines (`#E4DCD3`).
- Header text set in `headline-sm` with a custom slender `+` and `−` icon.
- Content body uncurls with calm pacing, presenting olfactory pyramids or artisanal formulations in structured tables without heavy background fills.