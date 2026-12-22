---
name: Financial Pix Receipt Application
colors:
  surface: '#0b1229'
  surface-dim: '#0b1229'
  surface-bright: '#323851'
  surface-container-lowest: '#060d24'
  surface-container-low: '#141a32'
  surface-container: '#181e36'
  surface-container-high: '#222941'
  surface-container-highest: '#2d344c'
  on-surface: '#dce1ff'
  on-surface-variant: '#b9ccb5'
  inverse-surface: '#dce1ff'
  inverse-on-surface: '#292f48'
  outline: '#849581'
  outline-variant: '#3b4b3a'
  surface-tint: '#00e55b'
  primary: '#edffe8'
  on-primary: '#003911'
  primary-container: '#00ff66'
  on-primary-container: '#007128'
  inverse-primary: '#006e27'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#faf9ff'
  on-tertiary: '#213050'
  tertiary-container: '#d1ddff'
  on-tertiary-container: '#526184'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6bff83'
  primary-fixed-dim: '#00e55b'
  on-primary-fixed: '#002107'
  on-primary-fixed-variant: '#00531b'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#d9e2ff'
  tertiary-fixed-dim: '#b7c6ee'
  on-tertiary-fixed: '#0a1a3a'
  on-tertiary-fixed-variant: '#384668'
  background: '#0b1229'
  on-background: '#dce1ff'
  surface-variant: '#2d344c'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  label-sm:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes a high-performance, trustworthy, and modern financial aesthetic built for speed and clarity. The brand personality is precise, efficient, and exceptionally secure, evoking a sense of effortless digital transactions and instant validation. 

We embrace a refined **Minimalism** approach combined with subtle **Glassmorphism** depth. The visual language relies on generous whitespace, pristine typographic hierarchy, and sharp data presentation, avoiding unnecessary ornamental clutter to keep focus squarely on transaction details and receipts.

## Colors

The palette is engineered specifically for a dark-mode-first financial environment. Deep midnight blues provide an immersive, premium canvas that reduces eye strain during frequent use, while vibrant neon green highlights deliver instant, unambiguous visual confirmation for successful Pix receipts and key interactive states.

- **Primary (`#00FF66`):** Neon green reserved for primary actions, success states, and key highlights.
- **Secondary (`#10B981`):** Emerald green used for supportive success indicators and secondary interactive elements.
- **Tertiary (`#1B2A4A`):** Deep slate blue used for structural containers, cards, and elevated surfaces.
- **Neutral (`#0A1128`):** Deep void blue utilized for base backgrounds and canvas foundations.

## Typography

Typography balances geometric distinction in headers with supreme legibility in dense financial data views. Plus Jakarta Sans provides a friendly yet authoritative tone for monetary values and headings, while Inter delivers crisp, neutral readability for transaction histories, metadata, and receipt details. Ensure numeric values utilize tabular figures where possible to maintain clean vertical alignment across receipt line items.

## Layout & Spacing

The application utilizes a fluid grid system tailored for rapid mobile-first receipt inspection, scaling gracefully to centered container layouts on desktop viewports. A strict 4px/8px geometric spacing rhythm governs all paddings and component gaps to establish predictable visual pacing. 

- **Mobile:** Single-column layout with 20px outer canvas margins and 16px component gutters.
- **Tablet & Desktop:** Centered max-width container (600px optimal for receipts) with structured grid breakdowns for metadata cards.

## Elevation & Depth

Visual hierarchy relies on **ambient shadows** paired with tonal surface layering. Because the interface defaults to a dark environment, elevation is communicated through subtle luminance shifts rather than stark black shadows.

- **Surface 0 (Canvas):** `#0A1128` (Base background)
- **Surface 1 (Cards):** `#1B2A4A` with diffuse, low-opacity shadows (`0px 8px 24px rgba(0, 0, 0, 0.32)`)
- **Surface 2 (Floating elements / Modals):** Elevated containers featuring soft, ambient glows tinted with the primary neon green (`0px 12px 32px rgba(0, 255, 102, 0.08)`) to signify interactive importance.

## Shapes

The design system adopts a **Rounded** shape language (`0.5rem` base border radius, scaling to `1rem` for `rounded-lg` and `1.5rem` for `rounded-xl`). This friendly curvature softens the dense technical data of financial transactions, making receipts feel approachable, modern, and carefully crafted. Interactive elements, primary containers, and status badges share consistent corner radii to unify the overall component ecosystem.

## Components

### Buttons
- **Primary:** Solid neon green (`#00FF66`) background with deep neutral text (`#0A1128`). High emphasis, used for primary actions like "Share Receipt" or "Copy Pix Code".
- **Secondary:** Outlined or surface-tinted (`#1B2A4A`) with light neutral labels, used for secondary flows like "New Payment".
- **Ghost:** Transparent background with neon green text for tertiary actions.

### Chips & Badges
- Pill-shaped status indicators. Success states utilize a translucent neon green background (`rgba(0, 255, 102, 0.15)`) with solid neon green text (`#00FF66`) to instantly communicate confirmed Pix transactions.

### Lists & Transaction Rows
- Compact, high-density rows separating transaction metadata with hairline borders (`rgba(255, 255, 255, 0.08)`). Left-aligned icons with contrasting circular containers indicate transaction type.

### Checkboxes & Radio Buttons
- Custom styled controls featuring deep blue tracks with neon green active fills and smooth transition states.

### Input Fields
- Enclosed in surface-tier containers (`#1B2A4A`) with subtle low-contrast outlines. Focus states transition smoothly to a neon green border glow to confirm active input.

### Cards
- The foundational structural element for receipts. Surface-1 containers with soft ambient shadows, generous internal padding (`space-lg`), and clear typographic separation between header, body metadata, and footer actions.

### Additional Components
- **QR Code Container:** A dedicated high-contrast white or neutral light card module designed specifically for displaying Pix QR codes with embedded branding.
- **Copy-Paste Hash Bar:** A specialized mono-spaced input truncate component with a dedicated inline copy action button and success tooltip.