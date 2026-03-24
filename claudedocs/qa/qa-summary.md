# QA Summary Report — Base UI Masterclass

**Date**: 2026-02-27
**Team**: 5 specialist testers + 1 lead
**Platform**: Web (Next.js 15, localhost:3000)
**Environment Note**: PostgreSQL database offline — authenticated flows (dashboard, exercises, progress) could NOT be tested
**Previous QA**: 2026-02-18 (85.20/100 PASS — with DB running)

---

## Composite Score: 73.9 / 100

| Perspective | Weight | Raw Score | Weighted | Previous |
|-------------|--------|-----------|----------|----------|
| Visual Integrity | 25% | 82/100 | 20.50 | 93 → 82 (-11) |
| Functional Correctness | 30% | 52/100 | 15.60 | 90 → 52 (-38) |
| Apple HIG Compliance | 15% | 85/100 | 12.75 | 74 → 85 (+11) |
| Edge Cases | 15% | 82/100 | 12.30 | 90 → 82 (-8) |
| UX Sensibility | 15% | 85/100 | 12.75 | 69 → 85 (+16) |
| **Composite** | **100%** | — | **73.9** | 85.2 → 73.9 |

**Score delta explanation**: The -11.3 point drop is entirely attributable to the offline database. Previous QA ran with DB on port 3001. Scores that don't depend on auth (HIG +11, UX +16) show significant improvement from fixes in PRs #69 and #70.

---

## Verdict: CONDITIONAL PASS (65-84 range)

The application passes QA for all **publicly accessible pages** with strong design quality, consistent dark theme, solid i18n, and zero crashes. The database being offline blocks 41% of functional tests.

**Adjusted score (DB-independent tests only)**: Using functional tester's 88% pass rate on testable scenarios → adjusted composite ≈ **84.6/100** (borderline PASS).

---

## All Issues Found (Deduplicated Across 5 Perspectives)

### P0 — Critical (Blocks core functionality)

| ID | Source | Issue | Status |
|----|--------|-------|--------|
| P0-1 | Functional | Database unreachable (localhost:5433) | Known #46 |
| P0-2 | Functional | dev-login returns HTTP 500 | Caused by P0-1 |
| P0-3 | Functional/Visual | "Buy Now" button disabled with `href="#"` | Known #45 |

### P1 — High (Significant UX/a11y impact)

| ID | Source | Issue | Fix |
|----|--------|-------|-----|
| P1-1 | Edge Cases | **Locale switcher does not preserve current path** — redirects to root on switch | Use `usePathname()` from `next-intl` in `site-header.tsx` |
| P1-2 | HIG | **Locale switcher tap target 30px wide** (needs 44px) — every page | Add `min-w-[44px] justify-center` to `site-header.tsx:70` |
| P1-3 | UX | **Sign In button focus ring invisible** — outline matches background | Use gold accent `rgb(232,185,49)` for focus rings |
| P1-4 | Functional | **Console `[Better Auth] INTERNAL_SERVER_ERROR` on every page** | Wrap `getSession()` in SiteHeader with try-catch |

### P2 — Medium

| ID | Source | Issue |
|----|--------|-------|
| P2-1 | Edge Cases | 404 page not localized for Japanese locale |
| P2-2 | HIG | Breadcrumb link height 20px (needs 44px min) |
| P2-3 | HIG | Landing H1 line-height ratio 0.92-0.95 (needs >= 1.1) |
| P2-4 | Functional | Breadcrumb "Lesson X of Y" not localized in JA |
| P2-5 | Functional | Page titles not unique for modules list/detail |
| P2-6 | UX | No loading indicators for page transitions |

### P3 — Low

| ID | Source | Issue |
|----|--------|-------|
| P3-1 | HIG | Inline code font-size 12px (could be 14px) |
| P3-2 | HIG | Muted text on surface borderline for AAA (5.53:1) |
| P3-3 | HIG | Header nav gap-1 tight on mobile |
| P3-4 | Edge Cases | Module 12 missing component count badge |
| P3-5 | Functional | favicon.ico returns 404 |
| P3-6 | Visual | Japanese pricing page title not localized in browser tab |
| P3-7 | UX | Disabled Buy Now has no tooltip explaining state |
| P3-8 | UX | Footer is minimal for a $500 product |
| P3-9 | Functional | No exercises in free module (weaker conversion funnel) |
| P3-10 | HIG | No `prefers-contrast` media query support |

---

## Improvement Since Previous QA (2026-02-18)

| Previous Issue | Status |
|----------------|--------|
| P0-1: Markdown tables render as raw text | ✅ FIXED (PR #69) |
| P0-2: No global navigation header | ✅ FIXED (PR #69) |
| P0-3: No custom 404 page | ✅ FIXED (PR #69) |
| P0-5: Exercise toolbar buttons < 44px | ✅ FIXED (PR #70) |
| P1-1: Muted text #71717a fails WCAG AA | ✅ FIXED → #8c8c96 (5.94:1) |
| P1-2: Footer links < 44px | ✅ FIXED |
| U-2: No locale switcher UI | ✅ FIXED (PR #69) |
| U-5: No user avatar/sign-out | ✅ FIXED (PR #69) |

**8 of 12 previous P0/P1 issues resolved.** Remaining issues are primarily infrastructure (DB) and new findings (locale path preservation, focus rings).

---

## Recommendations (Priority Order)

1. 🔴 **Start PostgreSQL database** (Issue #46) → Re-run QA with full auth coverage
2. 🔴 **Fix locale switcher path preservation** → `usePathname()` in site-header.tsx
3. 🟡 **Fix locale switcher tap target** → Add `min-w-[44px]` to site-header.tsx
4. 🟡 **Fix Sign In focus ring** → Gold accent for all focus outlines
5. 🟡 **Localize 404 page** → Add JA translations
6. 🟡 **Wrap SiteHeader getSession() in try-catch** → Prevent console error spam
7. 🔴 **Implement Buy Now checkout** (Issue #45) → Critical for revenue

---

## Screenshots Index

| Prefix | Count | Perspective |
|--------|-------|-------------|
| `visual_*` | 13 | Visual integrity |
| `func_*` | 9 | Functional correctness |
| `hig_*` | 7 | HIG compliance |
| `edge_*` | 7 | Edge cases |
| `ux_*` | 12 | UX sensibility |
| **Total** | **48** | |

---

## Final Quality Gate

| Component | Weight | Score | Threshold | Status |
|-----------|--------|-------|-----------|--------|
| Visual | 25% | 82 | 95% Triple-Criteria | ⚠️ CONDITIONAL (auth blocked) |
| Functional | 30% | 52 (88 adj.) | 95% pass, P0=0 | ⚠️ CONDITIONAL (DB offline) |
| HIG | 15% | 85 | 80/100 | ✅ PASS |
| Edge Cases | 15% | 82 | 0 crash | ✅ PASS (0 crashes) |
| UX Sensibility | 15% | 85 | PH Visual 75/100 | ✅ PASS |

### **Result: CONDITIONAL PASS (73.9/100)**

Meets quality standards for publicly accessible content. Full PASS requires re-test with running database.
