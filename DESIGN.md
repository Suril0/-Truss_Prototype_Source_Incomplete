---
name: Truss Design System
description: Verified event-industry portfolio and crew network — 3-layer tokens, Dual-Canvas surfaces, 4-level mobile typography, and pill controls.
colors:
  bg-canvas-pure: "#FFFFFF"
  bg-canvas-form: "#F4F4F6"
  bg-card: "#FFFFFF"
  bg-chip: "#EBEBEF"
  text-primary: "#0B0B0C"
  text-secondary: "#4A4A52"
  text-muted: "#6B6B76"
  icon-muted: "#DCDCE2"
  accent-primary: "#C81E1E"
  accent-hover: "#A81717"
  accent-on-light: "#B91C1C"
  accent-on-dark: "#F25C5C"
  accent-soft: "#FEF2F2"
  secondary-brand: "#0B0B0C"
  status-verify: "#166534"
  status-warning: "#D97706"
  status-critical: "#991B1B"
typography:
  display:
    fontFamily: "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "32px"
  heading:
    fontFamily: "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "24px"
  body:
    fontFamily: "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  control:
    fontFamily: "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  caption:
    fontFamily: "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  screen-x: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.accent-primary}"
    textColor: "{colors.bg-card}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  button-dark:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.bg-card}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  card-default:
    backgroundColor: "{colors.bg-card}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Truss Design System

## Overview
Truss is a mobile-first verified portfolio and crew network for Indian event professionals. The visual system balances **pure gallery clarity** for photography with **crisp tactile separation** on forms and profiles, anchored by Figma `Truss-Showcase` (`node-id=122-1092`).

## Colors — Dual-Canvas System & Landing Page Brand Palette (`https://truss-lp-eta.vercel.app/`)
- **Primary Brand Color (Truss Crimson):** `#C81E1E` (`--accent-primary`), Hover `#A81717`, High-Contrast Text on Light `#B91C1C`, Accent on Dark `#F25C5C`, Soft Tint `#FEF2F2` / `rgba(200, 30, 30, 0.08)`.
- **Secondary Brand Color (Obsidian Ink):** `#0B0B0C` (`--secondary-brand`, primary typography & dark secondary CTAs) paired with Elevated Charcoal `#141417` and Cool Slate `#4A4A52` secondary copy.
- **Pure White Canvas (`#FFFFFF`)**: Used on photo-first and discovery screens (`Home`, `Search`, `Project Showcase`, `Crew & Circles`, `Splash / Auth`) so photography and typography breathe cleanly.
- **Cool Slate Form Canvas (`#F4F4F6`)**: Matched directly to `--color-surface-light` from the Truss landing page. Used on card- and form-heavy utility screens (`Profile`, `Edit Profile`, `Specialisation & Skills`, `Project Details`, `Media Pick`, `New Entry`, `New Post`, `Crew Info`, `Create Crew`, `Settings`) so `#FFFFFF` cards lift cleanly off the canvas.
- **Hairline Borders & Elevation**: All cards use `1px solid rgba(11, 11, 12, 0.08)` (`--border-hairline`) with quiet micro-elevation (`0 1px 2px rgba(11, 11, 12, 0.04)` on form cards, `none` on pure-white feed cards). Heavy drop shadows and multi-hued pastel icon tiles are prohibited.
- **Monochrome Icon Wells**: Category/discipline icon containers use unified `#F4F4F6` fill with `#4A4A52` strokes; Truss Crimson `#C81E1E` (`#FEF2F2` tint) is reserved strictly for the **selected** state and primary CTAs.
- **Semantic Colors**: Verify Green `#166534`, Warning Amber `#D97706`, Critical Red `#991B1B`.

## Typography — 4-Level Mobile Scale (`Space Grotesk`) & Sentence Case
- **Weights (`400 / 500 / 600`)**: Cap heading weight at `600` (no shouting `700`–`800` headings). Hierarchy comes from size and color, not excessive weight.
- **Sentence / Title Case Everywhere**: All buttons, badges, section headers, and card titles use natural sentence/title case (e.g., `Share project`, `Designer Jamming`, `Selected media order`, `Verified metadata`, `Hard skills`, `Soft skills`). No uppercase tracked micro-labels.
- **Tabular Numbers**: All metrics, tab counts, step indicators (`1 / 3`), character counters (`0 / 60`), and `Month Year` dates (`Nov 2026`) use `font-variant-numeric: tabular-nums`.
- **L1 · Display / Screen Title (`24px / 32px`, `600`)**: Page titles (`Settings`, `Sign in to Truss`, Project Showcase H1).
- **L2 · Section / Card Title (`18px / 24px`, `600`)**: User names, card headings, modal titles, section headers.
- **L3 · Body & Form Inputs (`16px / 24px`, `400`–`500`)**: Reading text, bios, descriptions, and `<input>` / `<textarea>` fields (prevents mobile auto-zoom). Compact pill buttons & tabs use `14px / 20px`.
- **L4 · Caption & Meta (`12px / 16px`, `400`–`500`)**: Hard mobile floor (`>= 12px`) for `@handles`, dates, member counts, and field labels.

## Layout, Rhythm & Proximity (`16 / 8 / 4` Rule)
- **Responsive Width**: No fixed pixel widths on inner screens; every screen adapts fluidly to the viewport with **`12px` left & right horizontal margins** on content bodies, while sticky top headers span **100% edge-to-edge left-to-right**.
- **Card Rhythm (`16 / 8 / 4`)**: `16px` outer card padding, `8px` gap between sibling elements inside a card, `4px` tight gap between paired text lines (e.g., heading + subheading).
- **Law of Proximity (Grouping)**: Related controls sit closer together (`6px`–`12px`) than distinct sections (`20px`–`24px`). Never space unrelated sections equally.
- **Bottom CTAs & Clearance**: Primary completion buttons sit at the bottom as full-width `9999px` pills over a subtle canvas fade (no boxed white "island"). Scrollable views with bottom navigation maintain `88px` bottom padding.

## Shapes & Components
- **Buttons**: Always fully rounded pills (`9999px`) across primary, dark, secondary, and danger actions; sentence-case labels (`Share project`, `Next`, `Save`).
- **Accordions**: Expandable inline panels (such as `Skills & specialisations` on Profile) use a clean rotating chevron icon (`⌄`/`⌃`, `150ms`) rather than a pill button.
- **Gallery Album Switcher**: Inline `15px / 600` album title + chevron (`Recents ⌄`) paired with a right-aligned `tabular-nums` item count (iOS/Instagram native pattern).
- **Cards**: Pure `#FFFFFF`, `16px` radius, `16px` padding, `1px solid rgba(24, 24, 27, 0.08)` hairline border.
- **Inputs**: `12px` radius, `16px` font size, `1px` hairline border with `#18181B` focus ring.
- **Headers & Progress**: Edge-to-edge sticky header with Back button + `1 / 3` step pill and top orange loading bar on multi-step flows (`Project Details`, `Media Pick`, `New Entry`). Profile completion progress shows on Home/Profile **only when `<= 90%`** and is hidden on `Search` and `Crews`.

## Motion & Installed Native Feel (Emil Kowalski 23-Skill Standards)
- **Custom Easing Curves**: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (UI feedback & popovers, `<300ms`), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (on-screen morphs & switches), `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (iOS-style bottom sheets, `320ms`). Never use `ease-in`, `scale(0)`, or `transition: all`.
- **Tactile Press Physics**: Every pressable button, card, pill, tab, and media tile responds on pointer-down via `:active { transform: scale(0.97); }` (`140ms var(--ease-out)`).
- **Platform Native Baseline**: `viewport-fit=cover, interactive-widget=resizes-content`, `-webkit-tap-highlight-color: transparent`, `overscroll-behavior: none` on root (`contain` on sheets), `touch-action: manipulation` + `user-select: none` on controls only, hover states gated behind `@media (hover: hover) and (pointer: fine)`, and `@media (prefers-reduced-motion: reduce)` opacity-only fallbacks.
- **Native Materials & Geometry**: Frosted translucent bars (`rgba(255,255,255,0.82)` + `backdrop-filter: saturate(180%) blur(20px)` + `0.5px` hairlines), 6-stop eased gradient fades behind bottom CTAs, recessed iOS segmented controls, `58px` inset list separators, concentric card radii (`20px → 14px`, `18px → 10px`), and locked media `aspect-ratio` for zero CLS.
