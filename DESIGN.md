---
name: Truss Design System
description: Verified event-industry portfolio and crew network — 3-layer tokens, Dual-Canvas surfaces, 4-level mobile typography, and pill controls.
colors:
  bg-canvas-pure: "#FFFFFF"
  bg-canvas-form: "#F5F5F4"
  bg-card: "#FFFFFF"
  bg-chip: "#EAE8E4"
  text-primary: "#18181B"
  text-secondary: "#52525B"
  text-muted: "#71717A"
  icon-muted: "#CACACE"
  accent-primary: "#FF5A16"
  accent-hover: "#E44B0D"
  accent-soft: "#FFF4EE"
  status-verify: "#12A36B"
  status-warning: "#F59E0B"
  status-critical: "#EF4444"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "32px"
  heading:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "24px"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  control:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  caption:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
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

## Colors — Dual-Canvas System
- **Pure White Canvas (`#FFFFFF`)**: Used on photo-first and discovery screens (`Home`, `Search`, `Project Showcase`, `Crew & Circles`, `Splash / Auth`) so photography and typography breathe cleanly.
- **Warm Stone Form Canvas (`#F5F5F4` / `hsl(30, 5%, 96%)`)**: Used on card- and form-heavy utility screens (`Profile`, `Edit Profile`, `Project Details`, `Media Pick`, `New Entry`, `New Post`, `Crew Info`, `Create Crew`, `Settings`) so `#FFFFFF` cards lift cleanly off the canvas with `1px` hairlines (`rgba(24, 24, 27, 0.10)`).
- **Accent & Semantic Colors**: Signal Orange `#FF5A16` (primary CTAs, active step progress, verified badge), Verify Green `#12A36B`, Warning Amber `#F59E0B`, Critical Red `#EF4444`.

## Typography — 4-Level Mobile Scale (`Inter`)
- **L1 · Display / Screen Title (`24px / 32px`, `600`–`700`)**: Page titles (`Settings`, `Welcome Back to Truss`, Project Showcase H1).
- **L2 · Section / Card Title (`18px / 24px`, `600`)**: User names, card headings, modal titles, section headers.
- **L3 · Body & Form Inputs (`16px / 24px`, `400`–`500`)**: Reading text, bios, descriptions, and `<input>` / `<textarea>` fields (prevents mobile auto-zoom). Compact pill buttons & tabs use `14px / 20px`.
- **L4 · Caption & Meta (`12px / 16px`, `400`–`500`)**: Hard mobile floor (`>= 12px`) for `@handles`, dates, member counts, and field labels.

## Layout & Responsive Grid
- **Responsive Width**: No fixed pixel widths on inner screens; every screen adapts fluidly to the viewport with **`12px` left & right horizontal margins**.
- **Spacing Scale**: `4px` / `8px` grid (`4, 8, 12, 16, 20, 24, 32`).
- **Bottom Clearance**: Scrollable views with bottom navigation maintain `88px` bottom padding so cards and tabs never clip behind the `64px` fixed nav bar.

## Shapes & Components
- **Buttons**: Always fully rounded pills (`9999px`) across primary, dark, secondary, and danger actions.
- **Cards**: Pure `#FFFFFF`, `16px` radius, `1px solid rgba(24, 24, 27, 0.10)` hairline border, neutral micro-shadow `0 1px 3px rgba(0, 0, 0, 0.04)`.
- **Inputs**: `12px` radius, `16px` font size, `1px` hairline border with `#18181B` focus ring.
- **Headers & Progress**: Consistent Back button + `1 / 3` step pill and top orange loading bar on multi-step flows (`Project Details`, `Media Pick`, `New Entry`). Profile completion progress shows on Home/Profile **only when `<= 90%`** and is hidden on `Search` and `Crews`.

## Motion
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`
- **Buttons / Tabs / Toggles**: `150ms`
- **Sheets / Modals / Page Transitions**: `320ms`
