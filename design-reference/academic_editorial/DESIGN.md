---
name: Academic Editorial
colors:
  background: '#F7F6F1'
  surface: '#FFFFFF'
  surface-subtle: '#F1EFE8'
  surface-hover: '#ECE9DF'
  text-primary: '#292F2B'
  text-secondary: '#575E58'
  text-muted: '#6C736C'
  primary: '#426454'
  primary-hover: '#355144'
  on-primary: '#FFFFFF'
  secondary: '#DCE6DC'
  on-secondary: '#264034'
  warm: '#BD8065'
  warm-subtle: '#FAF0EB'
  on-warm: '#6D3E29'
  border: '#E7E5DC'
  border-strong: '#D3CFC2'
  error: '#B43C3C'
  error-subtle: '#FCEEEE'
  on-error: '#7F1D1D'
typography:
  display:
    fontFamily: Newsreader
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 30px
    fontWeight: '400'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.375rem
  md: 0.375rem
  lg: 0.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies the rigor of traditional academic publishing merged with the quiet efficiency of contemporary software tools. The emotional tone is deliberate, studious, and unhurried—designed to evoke the tactile comfort of high-grade paper, archival bindings, and focused library environments.

Visual clutter, excessive gradients, glowing buttons, purple accents, decorative icons, excessive rounded cards, and generic AI-dashboard styling are explicitly avoided in favor of typographic precision, restrained borders, natural colours, clear hierarchy, and purposeful whitespace.

> **Reference Notice:** The exported HTML prototypes in `design-reference/` are visual layout references only, not production code. Production code uses Tailwind CSS, `shadcn/ui` primitives, and `lucide-react` icons aligned to the canonical palette below.

### Design Movement & Core Principles
- **Academic Editorial:** Clear typographic authority pairing `Newsreader` for editorial headings with `Inter` for interface text and `JetBrains Mono` for technical metadata.
- **Material Restraint:** Rely on warm ivory background (`#F7F6F1`), crisp white surfaces (`#FFFFFF`), and restrained stone borders (`#E7E5DC`) to establish focus.
- **Content-Forward Utility:** Visual weight is driven by text weight, tabular alignments, and structured dividers rather than drop shadows or saturated accents.

## Colors

The canonical CampusTrace palette unifies the earlier prototype variations into a single high-contrast, archival-inspired system:

### Canonical Palette & Roles
- **Background (`#F7F6F1`):** Warm archival paper canvas for the overall workspace and sidebar.
- **Surface (`#FFFFFF`):** Crisp white cards, inputs, tables, and dialogs.
- **Primary Text (`#292F2B`):** Deep charcoal ink for high-contrast readability without harsh pure-black vibration.
- **Secondary Text (`#575E58`):** Accessible muted ink for supporting captions, metadata labels, and secondary copy.
- **Primary Accent (`#426454`):** Deep sage-forest green for primary actions, active navigation indicators, focus rings, and confirmed states (hover: `#355144`).
- **Secondary Accent (`#DCE6DC`):** Soft sage tint for subtle active highlights, eligible badges, and selected states (`#264034` foreground).
- **Warm Accent (`#BD8065`):** Muted terracotta reserved for urgent deadlines, review alerts, and pending attention chips (subtle fill `#FAF0EB`, foreground `#6D3E29`).
- **Borders (`#E7E5DC`):** Hairline stone dividers, card perimeters, and input outlines.

## Typography

The type system pairs **Newsreader** for editorial headings with **Inter** for interface text and **JetBrains Mono** for technical metadata.

### Rules & Hierarchy
- **Editorial Voice:** Use `Newsreader` for page titles (`h1`, `h2`) and major card titles. Apply standard capitalization without aggressive tracking.
- **Metadata & Indicators:** Tracked uppercase styling is permitted on `label-sm` (`letter-spacing: 0.04em; text-transform: uppercase`) for section kickers, table headers, and compact status tags.
- **Tabular Data:** Use `JetBrains Mono` (with `tabular-nums`) for timestamps, deadlines, counts, extraction provenance, and record IDs.

## Layout & Spacing

- **Desktop (`1024px+`):** Persistent left sidebar (`240px` width) separated by a `1px solid #E7E5DC` border, sticky top header (`64px`), and responsive main content container (`max-width: 1360px`) with generous breathing room.
- **Tablet & Mobile (`<1024px`):** Collapsible slide-over navigation drawer, single-column stacked layouts, accessible touch targets (`40px+`), and zero horizontal overflow.

## Elevation & Shapes

Depth is expressed through subtle tonal surface shifts (`#F7F6F1` vs `#FFFFFF`) and `1px solid #E7E5DC` borders rather than heavy drop shadows.

- **Inputs, Buttons, and Chips:** `4px`–`6px` radius (`rounded-sm` / `rounded-md`).
- **Cards, Panels, and Dialogs:** `8px` radius (`rounded-lg`). Avoid `rounded-2xl`/`rounded-3xl` bubble cards.
- **Circles (Avatars, Status Dots):** True circle (`rounded-full` = `9999px`), never squircle overrides.

## Components

### Buttons
- **Primary:** `#426454` fill, `#FFFFFF` text, `6px` radius, hover `#355144`, `focus-visible` 2px `#426454` ring with offset.
- **Secondary / Outline:** `#FFFFFF` or transparent fill, `1px solid #E7E5DC` border, `#292F2B` text, hover `#F1EFE8`.
- **Ghost / Subtle:** Transparent fill, `#575E58` text, hover `#F1EFE8`.
- **Warm / Destructive:** `#FAF0EB` / `#FCEEEE` fill with `#6D3E29` / `#7F1D1D` text and restrained `#BD8065` / `#B43C3C` border.

### Chips & Status Indicators
- Rectangular tags (`4px` radius), `11px` uppercase `Inter` or `12px` `JetBrains Mono`:
  - *Confirmed / Eligible:* `#DCE6DC` background, `#264034` text.
  - *Needs Review / Urgent:* `#FAF0EB` background, `#6D3E29` text, `#BD8065` indicator dot.
  - *Neutral / Archived:* `#F1EFE8` background, `#575E58` text.
  - *Failed / Error:* `#FCEEEE` background, `#7F1D1D` text.

### Input Fields & Tables
- **Inputs:** `#FFFFFF` background, `1px solid #E7E5DC` border, `#292F2B` text, `focus-visible` `#426454` border & ring.
- **Tables:** Compact rows with `1px solid #E7E5DC` horizontal dividers, `#F1EFE8` header strip, subtle `#F7F6F1` row hover.