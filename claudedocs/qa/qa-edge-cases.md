# Edge Case Testing Report

**Tester:** edge-case-tester (dedicated edge case pass via Playwright MCP)
**Date:** 2026-02-27
**Environment:** macOS Darwin 25.3.0, localhost:3000 (dev server), DB offline
**Browser:** Playwright (Chromium)

---

## Overall Score: 82/100

| Category | Score | Max |
|----------|-------|-----|
| 1. 404 / Not Found Pages | 16 | 20 |
| 2. Navigation Edge Cases | 18 | 20 |
| 3. Locale Switching Edge Cases | 12 | 20 |
| 4. Content Boundary Cases | 19 | 20 |
| 5. Browser Resilience | 17 | 20 |

**Crashes found:** 0
**Unrecoverable errors:** 0

---

## Category 1: 404 / Not Found Pages (16/20)

### Tests Performed

| Test | Result | Notes |
|------|--------|-------|
| `/nonexistent` | PASS | Shows styled 404 page with gold "404", "Page not found", "Go Home" button |
| `/modules/nonexistent-module` | PASS | Same styled 404 page displayed |
| `/modules/00-foundation/nonexistent-lesson` | PASS | Shows 404 with title "Lesson Not Found" |
| `/ja/nonexistent` | PARTIAL | 404 page displayed but text is in English ("Page not found"), not Japanese |
| 404 page styling consistency | PASS | Dark theme, gold accent color, centered layout matches site design |

### Issues Found

- **[BUG] 404 page is not localized** (-4 points): When visiting `/ja/nonexistent`, the 404 page shows "Page not found" and "Go Home" in English instead of Japanese. For a $500 bilingual product, this is a gap. The 404 strings should use `next-intl` translations.

### Screenshots

- `edge_404_nonexistent.png` -- Generic 404
- `edge_404_module.png` -- Module 404
- `edge_404_lesson.png` -- Lesson 404
- `edge_404_japanese.png` -- Japanese 404 (English text)

---

## Category 2: Navigation Edge Cases (18/20)

### Tests Performed

| Test | Result | Notes |
|------|--------|-------|
| Rapid navigation between modules | PASS | Clicked Module 01, back, Module 12 without issues |
| Browser back/forward | PASS | Navigated lesson -> module detail -> back to lesson correctly |
| Direct URL entry for deep page | PASS | `/modules/00-foundation/03-typescript-generics` loaded full TypeScript generics lesson content |
| Refresh on lesson page | PASS | Content persists correctly after direct navigation |
| Navigate away and back to lesson | PASS | Back button restores previous lesson content fully |
| Double-click on navigation link | PASS | No duplicate navigation, page loads once correctly |

### Issues Found

- **[MINOR] Automatic locale redirect** (-2 points): Visiting English URLs without `/en/` prefix redirects through locale detection. Browser preference sometimes redirects to `/ja/` instead of staying on English. Not a bug per se but could confuse users sharing English URLs.

---

## Category 3: Locale Switching Edge Cases (12/20)

### Tests Performed

| Test | Result | Notes |
|------|--------|-------|
| JA->EN on landing page | PASS | All content switches to English, URL changes from `/ja` to `/en` |
| EN->JA on landing page | PASS | All content switches to Japanese correctly |
| EN->JA on lesson page | **FAIL** | Navigates to `/ja` (landing) instead of `/ja/modules/00-foundation/01-introduction` |
| JA->EN on module detail page | **FAIL** | Navigates to `/en` (landing) instead of `/en/modules/00-foundation` |
| Invalid locale `/fr/modules` | PASS | Shows 404 page correctly |
| `/ja/modules/00-foundation` direct access | PASS | Japanese module detail loads correctly with full Japanese content |
| Locale switcher present on all page types | PASS | Present on landing, modules list, module detail, lesson, pricing, login |

### Issues Found

- **[BUG] Locale switcher does not preserve current path** (-8 points): This is the most significant edge case bug found. When switching locale on any page other than the landing page, the user is redirected to the root (`/` or `/ja`) instead of the equivalent page in the other locale. Examples:
  - On `/modules/00-foundation/01-introduction`, clicking "JA" goes to `/ja` instead of `/ja/modules/00-foundation/01-introduction`
  - On `/ja/modules/00-foundation`, clicking "EN" goes to `/` instead of `/en/modules/00-foundation`

  This breaks the user's reading context and forces them to re-navigate to where they were. For a bilingual $500 course, this is a critical UX deficiency.

  **Fix:** The locale switcher link should use `usePathname()` from `next-intl` to construct the current path in the target locale, rather than linking to the root.

---

## Category 4: Content Boundary Cases (19/20)

### Tests Performed

| Test | Result | Notes |
|------|--------|-------|
| Last module (12-capstone) renders | PASS | 3 lessons listed: Bundling, Documentation, Testing & Publish |
| First lesson in module -- prev/next links | PASS | Lesson 1 of 4 shows only "Next" link, no "Previous" -- correct boundary behavior |
| Last lesson in module -- prev/next links | PASS | Lesson 4 of 4 shows only "Previous" link, no "Next" -- correct boundary behavior |
| Very long lesson content | PASS | Lesson 04 (Project Setup) has extensive code blocks, tables, checklists -- no layout breaks on full-page screenshot |
| All 13 modules visible in list | PASS | Modules 00 through 12 all rendered on `/modules` page |
| Module with many lessons (Module 00, 4 lessons) | PASS | All 4 lessons listed with correct descriptions |
| Module with 3 lessons (Module 01) | PASS | Premium badges shown correctly on each lesson |

### Issues Found

- **[MINOR] Module 12 visual inconsistency** (-1 point): Module 12 (Capstone) shows "3 lessons" but no "X components" badge, unlike other paid modules which show "N lessons | N components". This is technically correct (capstone doesn't teach specific components) but creates a visual inconsistency.

### Screenshots

- `edge_last_lesson.png` -- Full page screenshot of last lesson (very long content)

---

## Category 5: Browser Resilience (17/20)

### Tests Performed

| Test | Result | Notes |
|------|--------|-------|
| Console errors during normal navigation | PARTIAL | One recurring BetterAuth/Prisma error on every page |
| Double-click on navigation links | PASS | No duplicate navigation or crashes |
| Page load performance | PASS | All pages load within 1-2 seconds, no visible delays |
| No growing console errors (memory leak indicator) | PASS | Error count stays at 1 per page load (same DB error repeated) |
| Site handles DB-down gracefully | PASS | All pages render fully despite database being unreachable |

### Console Error Analysis

One consistent error on every page load:
```
[Better Auth]: INTERNAL_SERVER_ERROR - PrismaClientInitializationError:
Can't reach database server at localhost:5433
```

This originates from `SiteHeader` attempting to check the session on every page render. The site handles this gracefully -- all public pages render correctly, the header falls back to showing "Sign In" instead of user info.

### Issues Found

- **[CONCERN] BetterAuth errors propagate to browser console** (-3 points): While functionally harmless, the database connection error is logged to the browser console on every page. This is a resilience concern:
  - In production, a temporary DB outage would fill user consoles with error traces
  - The error includes internal file paths and stack traces (information disclosure)
  - Should be caught server-side with a try-catch wrapper around the session check

### Screenshots

- `edge_pricing_page.png` -- Pricing page (rendered correctly)
- `edge_login_page.png` -- Login page with OAuth buttons
- `edge_modules_list_empty.png` -- Modules list page

---

## Critical Issues Summary

| Priority | Issue | Category | Impact |
|----------|-------|----------|--------|
| **HIGH** | Locale switcher does not preserve current path | Locale Switching | Users lose reading context when switching language on lesson/module pages |
| **MEDIUM** | 404 page not localized for Japanese | 404 Pages | Japanese users see English-only error page |
| LOW | BetterAuth errors leak to browser console | Resilience | Console noise + info disclosure, no functional impact |
| LOW | Module 12 missing component count badge | Content | Minor visual inconsistency |
| LOW | Automatic EN locale redirect behavior | Navigation | Shared English URLs may redirect to Japanese |

---

## Recommendations

1. **Fix locale switcher path preservation** (HIGH priority): Update the locale switcher component in `apps/web/components/site-header.tsx` to use `usePathname()` from `next-intl` and construct the equivalent URL in the target locale. This is the highest-impact fix for the bilingual user experience.

2. **Localize the 404 page** (MEDIUM priority): Add Japanese translations for "Page not found" and "Go Home" to `messages/ja.json`. Use `getTranslations()` in the not-found page component at `apps/web/app/not-found.tsx`.

3. **Suppress BetterAuth console errors** (LOW priority): Add error handling around the BetterAuth session check in `SiteHeader` to prevent database connection errors from appearing in the client console. Use a try-catch wrapper that returns a default "unauthenticated" state on failure.

---

## Verdict: PASS (with caveats)

Zero crashes, zero unrecoverable errors. The application handles all tested boundary conditions gracefully. The most impactful finding is the locale switcher not preserving the current page path, which significantly affects the bilingual user experience. The 404 localization gap is also notable for a product targeting Japanese users.
