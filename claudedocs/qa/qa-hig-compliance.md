# Apple HIG Compliance & WCAG AA+ Audit Report

**Date:** 2026-02-27
**Auditor:** hig-tester (automated)
**Pages Audited:** Landing, Login, Modules List, Module Detail, Lesson, Exercise (Compound Components), Pricing
**Previous Audit:** 2026-02-18 (score 74/100)

---

## Overall Score: 85 / 100 (up from 74)

| Category | Score | Max | Previous | Delta |
|----------|-------|-----|----------|-------|
| Typography | 17 | 20 | 16 | +1 |
| Tap Areas | 14 | 20 | 10 | +4 |
| Colors & Contrast | 19 | 20 | 14 | +5 |
| Spacing | 18 | 20 | 17 | +1 |
| Motion & Corner Radius | 17 | 20 | 23 | -6 (rescaled to /20) |

**Key improvements since last audit:**
- Muted text color fixed from #71717a (4.09:1, FAIL) to #8c8c96 (5.94:1, PASS)
- Footer links now meet 44px minimum height
- Exercise toolbar buttons appear to have been improved (Hint/Solution/Reset)

---

## 1. Typography (17/20)

### Passes

- **Font loading:** All three design system fonts load correctly:
  - Display: "Bricolage Grotesque" (headings) -- verified on all pages
  - Body: "Source Serif 4" (paragraph text) -- 16px/24px base
  - Mono: "Fira Code" (code blocks, section labels) -- verified in lesson code blocks
- **Heading hierarchy:** Correct H1 > H2 > H3 hierarchy on all pages:
  - Landing: H1 (60px) > H2 (30px) > H3 (18px) -- English
  - Landing: H1 (96px) > H2 (48px) > H3 (18px) -- Japanese (responsive)
  - Module Detail: H1 (36px) > H2 (16px)
  - Lesson: H1 (30px) > H2 (24px) > H3 (20px) -- clear descending scale
- **Code blocks:** Use `"Fira Code", "JetBrains Mono", monospace` -- confirmed
- **Letter spacing:** Headings use `-0.02em` tracking (tight, appropriate for display type)
- **Body text:** Source Serif 4 at 16px/24px (ratio 1.5) -- excellent readability

### Violations

| ID | Severity | Issue | Location | Details |
|----|----------|-------|----------|---------|
| T-1 | Medium | H1 line-height too tight | Landing page | EN: 60px/57px (ratio 0.95). JP: 96px/88.32px (ratio 0.92). HIG recommends >= 1.1 for readability. |
| T-2 | Low | H2 line-height at 1.0 | Landing page (JP) | H2 at 48px/48px (ratio 1.00). Multi-line wrapping would cause text overlap. |
| T-3 | Low | Inline code font-size small | Lesson pages | Inline `<code>` renders at 12px/16px -- smaller than surrounding 16px body text. |

### Recommendations

- Set H1 `line-height` to at least `1.1em` (e.g., `leading-tight` or `leading-[1.1]`)
- Set landing H2 `line-height` to at least `1.15em`
- Consider increasing inline code font-size to 14px

---

## 2. Tap Areas (14/20)

### Passes

| Element | Page | Size | Status |
|---------|------|------|--------|
| "Start Free Preview" CTA | Landing | 191x48px | PASS |
| "Buy Now -- $500" CTA | Landing/Pricing | 180-366x48px | PASS |
| "Base UI" logo | Global header | 101x44px | PASS |
| "Sign In" button | Global header | 79x44px | PASS |
| OAuth buttons | Login | 384x48px | PASS |
| Lesson cards | Module detail | 768x78px | PASS |
| "All Modules" back link | Module detail | 103x44px | PASS |
| Previous/Next navigation | Lesson pages | 376x79px | PASS |
| "GitHub" footer link | Landing footer | 50x44px | PASS |
| "Discord" footer link | Landing footer | 59x44px | PASS |
| Dashboard nav links | Header (auth) | min-h-[44px] | PASS |

### Violations

| ID | Severity | Issue | Location | Measured | Required |
|----|----------|-------|----------|----------|----------|
| TA-1 | **HIGH** | Locale switcher too narrow | Global header (ALL pages) | 30x44px | 44x44px |
| TA-2 | Medium | Breadcrumb link too short | Lesson pages | 145x20px | min-height 44px |

#### TA-1: Locale Switcher (Critical -- appears on every page)

**File:** `apps/web/components/layout/site-header.tsx:68-73`

```tsx
<Link
  href={altPath}
  className="inline-flex items-center min-h-[44px] px-2 text-xs font-mono text-text-muted hover:text-accent transition-colors"
>
  {altLocaleLabel}
</Link>
```

The `min-h-[44px]` is correctly set, but there is no `min-w-[44px]`. With `px-2` (8px each side) and 12px mono text rendering "JA"/"EN", the computed width is only **30px**. This fails Apple HIG's 44x44pt minimum tap area requirement.

**Fix:** Add `min-w-[44px] justify-center` to the className.

#### TA-2: Breadcrumb Link

The lesson page breadcrumb "Module 0: Foundation" renders at 145x20px. Width is fine (145px), but the height of 20px is below the 44px minimum. The text is small without sufficient vertical padding.

**Fix:** Add `min-h-[44px] inline-flex items-center` to the breadcrumb link.

**Screenshot:** See `claudedocs/qa/screenshots/hig_05_lesson.png`

---

## 3. Colors & Contrast (19/20)

### WCAG AA+ Contrast Ratios -- All Pass

| Text Color | Background | Contrast Ratio | AA (4.5:1) | AAA (7:1) |
|------------|------------|----------------|------------|-----------|
| #fafaf9 (primary) | #0a0a0b (bg) | **18.95:1** | PASS | PASS |
| #a1a1aa (secondary) | #0a0a0b (bg) | **7.72:1** | PASS | PASS |
| #8c8c96 (muted) | #0a0a0b (bg) | **5.94:1** | PASS | FAIL |
| #e8b931 (accent) | #0a0a0b (bg) | **10.76:1** | PASS | PASS |
| #fafaf9 (primary) | #141416 (surface) | **17.62:1** | PASS | PASS |
| #8c8c96 (muted) | #141416 (surface) | **5.53:1** | PASS | FAIL |

**Key improvement:** Previous audit found `--color-text-muted: #71717a` failing AA at 4.09:1. Current value `#8c8c96` now passes AA at 5.94:1.

### Additional Color Findings

- **Role-based color system:** Consistent CSS custom properties via Tailwind theme tokens. No hardcoded hex values in components.
- **Dark theme consistency:** No bright whites on dark background; all text uses the muted/secondary/primary scale.
- **Accent color:** #e8b931 gold used consistently for CTAs, badges ("FREE"), section labels, and selection highlight.
- **Surface elevation:** Clear hierarchy: `#0a0a0b` (bg) < `#141416` (surface) < `#1c1c1f` (elevated).

### Minor Note

| ID | Severity | Issue | Details |
|----|----------|-------|---------|
| C-1 | Low | Muted text on surface borderline for AAA | #8c8c96 on #141416 = 5.53:1. Passes AA (4.5:1) but not AAA (7:1). |

---

## 4. Spacing (18/20)

### Passes

- **Page margins:** `px-6` (24px) matching `--spacing-page: 24px`. Confirmed on module detail: `mainPadding: 24px / 24px`.
- **Vertical rhythm:** Module detail uses `py-16` (64px) for main content.
- **Card spacing:** Module list cards have consistent vertical gaps.
- **Max-width containment:** Landing sections `max-w-6xl` (1152px). Module list `max-w-3xl` (768px).
- **4/8 grid alignment:** All spacing values are multiples of 4px: 8px, 16px, 24px, 48px, 64px.

### Minor Issue

| ID | Severity | Issue | Details |
|----|----------|-------|---------|
| S-1 | Low | Header nav gap tight on mobile | `gap-1 sm:gap-4` (4px to 16px). On mobile, 4px gap combined with undersized locale switcher creates cramped nav. |

---

## 5. Motion & Corner Radius (17/20)

### Motion -- Passes

- **`prefers-reduced-motion` respected:** `globals.css:76-83` sets `animation-duration`, `animation-iteration-count`, `transition-duration`, and `scroll-behavior` to minimal values globally.
- **Transitions:** All use `0.15s` duration (`transition-colors`) -- subtle, non-jarring.
- **No excessive animations:** No autoplay, parallax, or decorative motion on any page.

### Defined Animations

Two keyframes in `globals.css`:
1. `scale-in` -- scale(0) to scale(1) with opacity
2. `fade-in-up` -- translateY(8px) to 0 with opacity

Both correctly disabled under `prefers-reduced-motion: reduce`.

### Corner Radius -- Passes

Correct use of design system scale:
- Logo badge: `rounded-md` (8px)
- Sign In button: `rounded-md` (8px)
- OAuth buttons: `rounded-lg` (12px)
- Module cards: `rounded-lg` (12px)
- Pills/badges: `rounded-full` (9999px)

### Minor Issues

| ID | Severity | Issue | Details |
|----|----------|-------|---------|
| M-1 | Low | Oversized border-radius | Modules list has element with `border-radius: 1.68e+07px` (cosmetic oddity from rounded-full on large element). |
| M-2 | Low | No `prefers-contrast` support | No CSS rules for `prefers-contrast: more`. |

---

## Summary of All Violations

### HIGH Priority

| ID | Category | Issue | Pages Affected | File |
|----|----------|-------|----------------|------|
| **TA-1** | Tap Areas | Locale switcher "JA"/"EN" is 30px wide (needs 44px) | ALL pages | `site-header.tsx:68-73` |

### Medium Priority

| ID | Category | Issue | Pages Affected |
|----|----------|-------|----------------|
| **TA-2** | Tap Areas | Breadcrumb link height 20px (needs 44px) | Lesson pages |
| **T-1** | Typography | H1 line-height ratio 0.92-0.95 (needs >= 1.1) | Landing page |

### Low Priority

| ID | Category | Issue |
|----|----------|-------|
| T-2 | Typography | H2 line-height ratio 1.00 on landing |
| T-3 | Typography | Inline code font-size 12px |
| C-1 | Colors | Muted text on surface borderline for AAA |
| S-1 | Spacing | Header nav gap-1 tight on mobile |
| M-1 | Motion | Oversized border-radius value |
| M-2 | Motion | No `prefers-contrast` media query |

---

## Screenshots

| Page | File |
|------|------|
| Landing (full) | `claudedocs/qa/screenshots/hig_01_landing_full.png` |
| Login | `claudedocs/qa/screenshots/hig_02_login.png` |
| Modules List | `claudedocs/qa/screenshots/hig_03_modules_list.png` |
| Module Detail | `claudedocs/qa/screenshots/hig_04_module_detail.png` |
| Lesson | `claudedocs/qa/screenshots/hig_05_lesson.png` |
| Exercise (Compound Components) | `claudedocs/qa/screenshots/hig_06_exercise.png` |
| Pricing | `claudedocs/qa/screenshots/hig_07_pricing.png` |

---

## Verdict: CONDITIONAL PASS (improved from previous audit)

The application demonstrates strong HIG compliance at **85/100** (up from 74/100). Key improvements include the muted text contrast fix (#71717a -> #8c8c96) and footer link tap target improvements.

**Must fix before release:**
- Locale switcher (TA-1): The "JA"/"EN" link at 30px width appears on every page and fails the 44px minimum tap target. Fix: add `min-w-[44px] justify-center` to `site-header.tsx:70`.

**Should fix:**
- Breadcrumb link height (TA-2): Add `min-h-[44px] inline-flex items-center` to lesson breadcrumb links.
- Landing H1 line-height (T-1): Increase from 0.92-0.95 to >= 1.1 ratio.

**Design system strengths:**
- Excellent color token architecture with full WCAG AA compliance
- Consistent 4/8 grid spacing system
- Proper `prefers-reduced-motion` support
- Clean heading hierarchy across all pages
- Corner radius follows documented 4/8/12/20px scale
