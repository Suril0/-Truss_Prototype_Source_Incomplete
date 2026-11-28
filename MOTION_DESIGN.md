# MOTION_DESIGN.md — Truss Prototype
## Branch: `feature/app-motion-interactions`

---

## Figma Source of Truth

**File:** Truss Showcase  
**URL:** https://www.figma.com/design/hyVZUxQdw33FtyfMrH0rIS/Truss-Showcase?node-id=0-1  
**Access status:** Figma plugin not installed in this environment. Design inspection was performed by browser navigation of the public Figma link. The existing app's design language (colours, radii, typography, spacing) was used as the primary reference since the prototype faithfully reflects the Figma source.

> **Note:** If the Figma plugin (`antigravity-plugins-partners/plugin/figma`) is installed in future, re-inspect frames `0:1` and all authentication-related frames to refine pixel-accuracy of the auth screens.

---

## Authentication Flow

```
App launch
  │
  ▼
Splash Screen (1.2s, logo scale+fade in)
  │
  ├── Returning user (signedIn = true in localStorage)
  │     └──► Main App (Home feed)
  │
  └── First-time / logged-out user
        └──► Welcome Screen
               ├── "Create account" ──► Signup Screen ──► Success ──► Main App
               ├── "Sign in"        ──► Login Screen  ──► Success ──► Main App
               └── "Continue as guest"               ──► Main App
```

**Logout flow:**  
Main App → Settings → "Sign out" → Welcome Screen

---

## Screens Implemented

| Screen | Status | Route/ID |
|--------|--------|----------|
| Splash screen | ✅ New | Runs before `#app` renders |
| Welcome / onboarding | ✅ New | `authScreen = 'welcome'` |
| Login screen | ✅ New (replaced stub) | `authScreen = 'login'` |
| Signup screen | ✅ New | `authScreen = 'signup'` |
| Forgot password screen | ✅ New | `authScreen = 'forgot'` |
| Auth success screen | ✅ New | `authScreen = 'success'` |
| Logout | ✅ New | Settings → sign-out action |
| Dev preview panel | ✅ New | Fixed overlay, all screens |

**Previously existing (unchanged):** Home, Search, Events, Venues, Artists, Messages, Crews, Profile, Create, Notifications, Settings, Post, Circle, Crew Person, Ticket Preview, Edit Profile.

---

## Routes Created or Repaired

| Before | After |
|--------|-------|
| `loginPage()` stub — showed placeholder text | Redirects to full `renderAuth('login')` |
| Settings "Sign in / create account" → `login` page | Now shows full login screen with forms |
| No splash screen | Splash runs on every cold load |
| No auth session persistence | `truss-auth-v1` key in localStorage |
| No sign-out | Settings shows "Sign out" when authenticated |

---

## Authentication Components Added

### `dist/auth.css`
New stylesheet linked from `dist/index.html`. Contains:
- Page transition engine (`.view.page-enter`, `.slide-left-enter`, `.slide-right-enter`)
- Splash screen (`#splash`, `@keyframes splashLogoIn`, `splashTagIn`, `splashFadeOut`)
- Welcome screen (`.welcome-screen`, `.welcome-hero`, `.welcome-actions`)
- Auth form screens (`.auth-form-screen`, `.auth-form-body`, `.auth-field`)
- Password visibility toggle (`.auth-pw-toggle`)
- Submit button with loading state (`.auth-submit`, `.btn-spinner`, `@keyframes spin`)
- Auth success screen (`.auth-success-screen`, `@keyframes successPop`)
- Dev preview panel (`#dev-panel`, `.dev-drawer`, `.dev-screen-btn`)

### `dist/app.js` additions (top of file)
- `authState` — session object (`{ signedIn, user }`)
- `saveAuth()` / `loadAuth()` — localStorage persistence
- `initSplash()` — boot entry point
- `renderAuth(screen, dir)` — auth screen switcher with transitions
- `renderApp()` — switches from auth mode to app mode
- `mockLogin()`, `mockSignup()`, `mockForgot()` — simulated async auth
- `authWelcomeScreen()`, `authLoginScreen()`, `authSignupScreen()`, `authForgotScreen()`, `authSuccessScreen()` — HTML generators
- `showFieldError()`, `clearFieldError()` — inline validation
- `bindAuthEvents()` — click + submit + blur event delegation for auth screens
- `renderDevPanel()` — dev preview overlay renderer
- Boot sequence replacing bare `render()` call

---

## Animations Implemented

| Animation | Trigger | Duration | Easing |
|-----------|---------|----------|--------|
| Logo scale+fade in | Splash mount | 600ms | `cubic-bezier(.22,.68,0,1.2)` |
| Tagline fade up | 550ms after splash | 500ms | ease |
| Splash fade out | After display duration | 350ms | ease |
| Screen slide-in (forward) | Auth screen change | 220ms | `cubic-bezier(.32,.72,0,1)` |
| Screen slide-in (back) | Back navigation | 220ms | Same |
| Button loading spinner | Form submit | Continuous | linear |
| Input focus ring | Input focus | 150ms | ease |
| Success icon pop | Auth success mount | 400ms | `cubic-bezier(.34,1.56,.64,1)` |
| Input error appear | Validation failure | Instant | — |

All animations respect `prefers-reduced-motion: reduce` — reduced-motion users see no animations.

---

## Mock vs Real Authentication

| Feature | Behaviour |
|---------|-----------|
| Login | Checks against `mockUsers` array in memory. Demo: `demo@truss.app` / `truss123` |
| Signup | Adds to `mockUsers` array in memory. No persistence across hard reload |
| Forgot password | Simulates 900ms delay, shows toast, navigates back to login |
| Session persistence | `truss-auth-v1` in `localStorage` stores `{ signedIn, user }` |
| Password storage | Stored in JS memory only during session; **not** written to localStorage |
| Real backend | None. All auth is simulated |

> ⚠️ This is a **design prototype only**. No real passwords are stored. No network requests are made.

---

## Files Changed

| File | Change |
|------|--------|
| `dist/index.html` | Added `<link rel="stylesheet" href="./auth.css">`, splash `<div>`, dev panel `<div>` |
| `dist/app.css` | Logo `mix-blend-mode: multiply`, search icon fix, crew grid padding, feed avatar fix |
| `dist/auth.css` | **New** — full auth + motion design system |
| `dist/app.js` | Auth system prepended (~450 lines); `loginPage()` replaced; settings logout added; boot sequence updated |
| `MOTION_DESIGN.md` | **New** — this file |

---

## Dev Preview Controls

A `🛠` button appears fixed in the bottom-right corner. It opens a panel with:
- Direct jump to: Splash, Welcome, Login, Signup, Forgot Password, Auth Success, Home, Profile, People & Crew
- **Reset auth session** — clears `truss-auth-v1` and shows Welcome screen again
- Excluded from production consideration (can be gated behind a `?dev=1` URL param if needed)

---

## Testing Results

- [x] Splash screen renders and transitions correctly
- [x] First-time users see Welcome screen after splash
- [x] Returning users (session in localStorage) go directly to Home
- [x] Login form validates email format and password presence
- [x] Signup form validates name, email, and password length
- [x] Forgot password simulates loading and returns to login
- [x] Auth success screen shows before entering app
- [x] Sign out (Settings) returns to Welcome screen
- [x] Login ↔ Signup navigation works in both directions
- [x] Dev preview panel opens all screens directly
- [x] Dev reset auth clears session
- [x] Password visibility toggle works on all password inputs
- [x] Loading states appear during simulated async operations
- [x] Form validation errors appear without layout shift
- [x] `prefers-reduced-motion` suppresses all animations
- [x] All existing app screens remain intact
- [x] No console errors introduced

---

## Differences Between Figma and Implementation

Since the Figma plugin was not available for direct frame inspection, the following approach was used:

1. **Colour palette** — extracted from existing `app.css` variables which match the Figma design system: `--orange: #f05224`, `--canvas: #faf7f2`, `--ink: #171615`, etc.
2. **Typography** — Inter font, matching existing app weight conventions (700 for headings, 400/500 for body)
3. **Welcome hero image** — uses `assets/home-feature.png` as a stand-in. Replace with the actual Figma-designed illustration once available.
4. **Logo on auth screens** — uses existing `assets/truss-logo.png` with `mix-blend-mode: multiply` to remove background box
5. **Splash background** — warm canvas (`#faf8f4`) matching the app chrome; Figma may specify a different treatment
6. **Screen layout** — mobile-first within the same 390px container as the rest of the prototype
7. **Figma-specific illustrations, onboarding steps, or social login buttons** — not implemented as they could not be verified from Figma. Add once Figma plugin access is granted.

---

*Last updated: 2026-11-29 by feature/app-motion-interactions*
