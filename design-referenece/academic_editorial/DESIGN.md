---
name: Academic Editorial
colors:
  surface: '#f5fbf4'
  surface-dim: '#d6dcd5'
  surface-bright: '#f5fbf4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff5ef'
  surface-container: '#eaefe9'
  surface-container-high: '#e4eae3'
  surface-container-highest: '#dee4de'
  on-surface: '#171d19'
  on-surface-variant: '#424844'
  inverse-surface: '#2c322e'
  inverse-on-surface: '#ecf2ec'
  outline: '#727973'
  outline-variant: '#c2c8c2'
  surface-tint: '#476555'
  primary: '#163326'
  on-primary: '#ffffff'
  primary-container: '#2d4a3b'
  on-primary-container: '#99b9a5'
  inverse-primary: '#adceba'
  secondary: '#865139'
  on-secondary: '#ffffff'
  secondary-container: '#ffb99b'
  on-secondary-container: '#7a4730'
  tertiary: '#29302c'
  on-tertiary: '#ffffff'
  tertiary-container: '#404642'
  on-tertiary-container: '#adb3ae'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c9ead6'
  primary-fixed-dim: '#adceba'
  on-primary-fixed: '#032014'
  on-primary-fixed-variant: '#304d3e'
  secondary-fixed: '#ffdbcd'
  secondary-fixed-dim: '#fcb799'
  on-secondary-fixed: '#341001'
  on-secondary-fixed-variant: '#6a3a24'
  tertiary-fixed: '#dee4de'
  tertiary-fixed-dim: '#c2c8c2'
  on-tertiary-fixed: '#171d19'
  on-tertiary-fixed-variant: '#424844'
  background: '#f5fbf4'
  on-background: '#171d19'
  surface-variant: '#dee4de'
typography:
  display:
    fontFamily: Newsreader
    fontSize: 44px
    fontWeight: '400'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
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
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies the rigor of traditional academic publishing merged with the quiet efficiency of contemporary software tools. The emotional tone is deliberate, studious, and unhurried—designed to evoke the tactile comfort of high-grade paper, archival bindings, and focused library environments.

The target audience consists of researchers, graduate scholars, academic fellows, and university faculty navigating grants, deadlines, and project pipelines. Visual clutter, neon highlights, and gamified flourishes are discarded in favor of typographic precision, deliberate structural hierarchy, and muted, natural pigment tones.

### Design Movement & Core Principles
- **Academic Editorial:** Clear typographic authority pairing an expressive serif with a functional, legible sans-serif for high-density academic metadata.
- **Material Restraint:** Rely on warm ivory surfaces, delicate stone-drawn outlines, and crisp white cards to establish focus.
- **Content-Forward Utility:** Visual weight is driven by text weight, tabular alignments, and structured dividers rather than drop shadows or saturated accents.

## Colors

The palette is derived from archival study environments, botanicals, and classic press materials. It rejects synthetic vibrancy in favor of pigments that remain gentle during long hours of research and writing.

### Roles & Application
- **Primary Accent (`#2D4A3B`):** Deep forest green. Applied to primary calls to action, active navigation states, selected filters, and focal badges.
- **Secondary Accent (`#BD8065`):** Muted terracotta/clay. Reserved strictly for temporal urgency, critical grant deadlines, status alerts, and overdue milestones.
- **Tertiary Accent (`#E5EBE5`):** Soft sage tint. Utilized for subtle selected row backgrounds, contextual tag fills, and secondary interactive states.
- **Neutral Foreground (`#292F2B`):** Deep charcoal ink. Replaces pure black to deliver soft, high-contrast readability without harsh visual vibration.
- **Surfaces & Canvases:**
  - Base canvas: `#FAF9F5` (Warm Ivory).
  - Elevated containers: `#FFFFFF` (Crisp White).
  - Subtle structural lines & dividing rules: `#E6E3DB` (Delicate Stone).
  - Secondary muted text: `#686E67`.

## Typography

The type system pairs **Newsreader** for literary, editorial titling with **Inter** for dense, precise tabular data and interface elements.

### Rules & Hierarchy
- **Editorial Voice:** Use `Newsreader` with optical sizes enabled where available. Apply standard capitalization without aggressive tracking on display levels.
- **Metadata & Indicators:** Small-caps or tracked uppercase styling is permitted solely on `label-sm` (`letter-spacing: 0.04em; text-transform: uppercase`) for category tags, dates, and catalog indices.
- **Tabular Data:** Use `Inter` or `JetBrains Mono` with `font-variant-numeric: tabular-nums` for timestamps, grant amounts, deadlines, and citation tallies to ensure strict vertical column alignment.

## Layout & Spacing

The layout is structured around an asymmetrical editorial workspace, optimizing for reading documents, tracking opportunity boards, and reviewing timeline schedules.

### Structural Blueprint
- **Layout Rhythm:** A fixed 12-column layout on standard viewports (max-width `1440px`), surrounded by generous margins (`2.5rem`) that emulate broad book margins.
- **Navigation:** Persistent left-hand index column (240px to 280px fixed width) built using subtle hairline borders rather than solid block navigation.
- **Information Density:** Compact vertical flow for tables and data rows (`space-sm` to `space-md`), balanced by generous breathing room around editorial headers (`space-xl`).
- **Responsive Adaptations:**
  - **Desktop (1024px+):** Full 12-column arrangement, dual-pane opportunity split views.
  - **Tablet (768px - 1023px):** Collapsible sidebar, 8-column grid, margins reduce to `1.5rem`.
  - **Mobile (<768px):** Single-column stacked stream, margins reduce to `1rem`, secondary metadata moves to drawer overlays.

## Elevation & Depth

This system intentionally rejects dramatic drop shadows, blurred lighting, and layered physical float states. Depth is expressed purely through surface value shifts and razor-thin hairline borders.

### Surface Tiers
- **Base Canvas (`#FAF9F5`):** The ground plane. Never elevated.
- **Containers & Panels (`#FFFFFF`):** Sits directly upon the canvas, defined by a 1px solid border in Stone (`#E6E3DB`).
- **Active / Overlaid Elements:** Menus, contextual tooltips, and modal sheets use pure white surfaces bound by a 1px Stone outline (`#DCD9D0`) coupled with a faint, diffuse ground shadow (`0 4px 16px rgba(41, 47, 43, 0.05)`).
- **Recessed Areas:** Search inputs, secondary sidebars, and read-only data cells adopt `#F4F2EC` without borders or inner shadows.

## Shapes

The geometry is precise, tailored, and lightly softened. Sharp 90-degree corners are restrained to full-page layouts, while interactive components and containers adopt disciplined, small radii to maintain an architectural, printed feel.

- **Base Radii:** 4px (`rounded-sm`) on input fields, buttons, and chips.
- **Card Containers:** 6px to 8px (`rounded-lg`) on primary content cards and structural dialogs.
- **Pill Shapes:** Strictly prohibited for major interface elements. Tag chips remain rectangular with slight rounding to reflect traditional catalog indexing tabs.

## Components

### Buttons
- **Primary:** Forest green (`#2D4A3B`) background, crisp white text, 4px border radius. Hover introduces a slight darkening (`#233B2F`). Focus state utilizes an offset 1px outer ring in forest green.
- **Secondary / Outline:** Transparent fill, 1px solid stone border (`#E6E3DB`), deep charcoal text (`#292F2B`). Hover shifts background to `#F4F2EC`.
- **Destructive / Urgent:** Clay tint background (`#FAF2EE`), clay border (`#BD8065`), clay text (`#9C5B42`).

### Chips & Metadata Tags
- **Opportunity Badges:** Small rectangular shapes (4px radius), 11px uppercase Inter. Padding: `2px 8px`.
- **Status Styles:**
  - *Open / Active:* `#E5EBE5` background with `#2D4A3B` typography.
  - *Upcoming / Deadline:* `#F9EFEA` background with `#BD8065` typography.
  - *Archived / General:* `#EFECE6` background with `#686E67` typography.

### Input Fields & Search Bars
- Background: `#FFFFFF` (or `#F4F2EC` when integrated into toolbars).
- Border: 1px solid `#E6E3DB`.
- Active / Focus: Border transitions to `#2D4A3B`; zero glowing ring, strictly a clean 1px stroke.
- Text: `#292F2B` body font with `#8C9189` placeholder styling.

### Cards & Opportunity Tiles
- Background: `#FFFFFF`.
- Perimeter: 1px uniform border in `#E6E3DB`.
- Layout: Structured layout containing an editorial title (`Newsreader`), metadata lockup row (funder, monetary value, location), and an absolute bottom anchor for the application deadline. Hover changes the border to `#C8C4B9` without vertical translation.

### Checkboxes & Radios
- Size: 16px square (2px radius for checkboxes, full circle for radios).
- Inactive: 1px stone border (`#D1CEC6`), ivory fill (`#FAF9F5`).
- Active: Solid `#2D4A3B` fill featuring a fine 1.5px white checkmark icon.

### Tables & Opportunity Registers
- Rows maintain a 40px–48px compact vertical height.
- Hairline horizontal divider (`1px solid #ECE9E1`) between entries; no vertical cell lines.
- Hover states trigger a subtle `#F7F5EE` wash across the entire row.