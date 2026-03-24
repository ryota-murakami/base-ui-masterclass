# QA Test Plan - base-ui-masterclass

## Platform & Environment

| Property | Value |
|----------|-------|
| Platform | Web (macOS Darwin 25.3.0) |
| Framework | Next.js 15.5.12 App Router |
| Runtime | Node.js + Turborepo monorepo |
| Auth | BetterAuth v1.4.18 (GitHub/Google OAuth) |
| Database | PostgreSQL (docker-compose) |
| i18n | next-intl (en/ja) |
| Test URL | http://localhost:3000 |
| Dev Login | http://localhost:3000/api/dev-login |

## Scope

$500 paid Base UI tutorial course. PR #49 recently merged adding:
- docker-compose.yml for local PostgreSQL
- Exercise completion flow (test-pass detection -> Mark Complete -> dashboard progress)
- Checkout button with env var
- jest-dom imports for Sandpack exercise test files
- CodeRabbit review fixes (aria-live, 44px tap targets, error handling, healthcheck)

## Routes Under Test

| Route | Type | Auth Required |
|-------|------|---------------|
| `/en` (landing page) | Marketing | No |
| `/en/pricing` | Marketing | No |
| `/en/login` | Auth | No |
| `/api/dev-login` | API | No |
| `/en/dashboard` | Course | Yes |
| `/en/modules` | Course | Yes (paywall) |
| `/en/modules/[moduleSlug]` | Course | Yes (paywall) |
| `/en/modules/[moduleSlug]/[lessonSlug]` | Course | Yes (paywall) |
| `/ja/*` (all above in Japanese) | i18n | Same as above |

## Key Components

| Component | File | Purpose |
|-----------|------|---------|
| CheckoutButton | `components/marketing/checkout-button.tsx` | Links to LemonSqueezy checkout |
| ExerciseProvider | `components/exercise/exercise-provider.tsx` | Exercise state management |
| ExerciseSandpack | `components/exercise/exercise-sandpack.tsx` | Code editor + test runner + hints/solution |
| PaywallGuard | `components/course/paywall-guard.tsx` | Purchase check for course content |
| ExternalLink | `components/ui/external-link.tsx` | External link with proper attributes |

---

## Test Areas

### 1. Visual Integrity (25% weight)

**Landing Page (`/en`)**
- [ ] Hero section renders with title, description, CTA
- [ ] Module curriculum section displays all 13 modules
- [ ] "How it works" 3-step section renders correctly
- [ ] "What's included" section with features
- [ ] Pricing CTA renders with $500 price
- [ ] Japanese locale (`/ja`) renders all translated strings
- [ ] No layout overflow, broken images, or clipped text
- [ ] Responsive: mobile (375px), tablet (768px), desktop (1280px)

**Dashboard (`/en/dashboard`)**
- [ ] Progress bar displays overall percentage
- [ ] Module cards show individual progress
- [ ] Completed/total exercise counts render correctly
- [ ] Layout integrity at all breakpoints

**Exercise Page**
- [ ] Sandpack editor renders with syntax highlighting
- [ ] Test runner panel visible
- [ ] Hints accordion functional
- [ ] Solution toggle works
- [ ] Mark Complete button visible after tests pass
- [ ] Proper code theme (SANDPACK_THEME)

**Login Page**
- [ ] OAuth buttons (GitHub, Google) render
- [ ] Proper layout and spacing

### 2. Functional Correctness (30% weight)

**Navigation**
- [ ] Landing page -> Pricing link works
- [ ] Landing page -> Login link works
- [ ] Navigation between modules and lessons
- [ ] Back navigation works correctly

**Dev Login Flow**
- [ ] `GET /api/dev-login` creates session and redirects
- [ ] Session cookie (`better-auth.session_token`) is set
- [ ] Redirect goes to dashboard
- [ ] Authenticated user can access course content

**Exercise Completion Flow (PR #49 focus)**
- [ ] Sandpack loads exercise code
- [ ] Tests can be run in Sandpack
- [ ] Test results display pass/fail counts
- [ ] All-pass triggers "Mark Complete" button enable
- [ ] Mark Complete calls progress API
- [ ] Dashboard updates with new completion
- [ ] Exercise persistence (reload retains state)

**Checkout Button**
- [ ] Renders when CHECKOUT_URL env var is set
- [ ] Opens in new tab (`target="_blank"`)
- [ ] Has `rel="noopener noreferrer"`
- [ ] Fallback behavior when env var is missing

**Paywall Guard**
- [ ] Unauthenticated users cannot access course content
- [ ] Unpurchased users see paywall
- [ ] Purchased users see full content
- [ ] Free modules accessible without purchase

**API Endpoints**
- [ ] `POST /api/progress` - marks exercise complete
- [ ] `GET /api/progress` - returns user progress
- [ ] `POST /api/auth/[...all]` - BetterAuth routes
- [ ] `POST /api/license/verify` - license verification

### 3. Apple HIG Compliance (15% weight)

**Typography**
- [ ] Consistent font usage (system fonts / SF Pro)
- [ ] Readable line-height and letter-spacing
- [ ] Proper heading hierarchy (h1 > h2 > h3)

**Tap Targets**
- [ ] All interactive elements >= 44x44px (PR #49 fix)
- [ ] Buttons, links, toggles meet minimum size
- [ ] No overlapping tap targets

**Colors & Contrast**
- [ ] WCAG 2.2 AA+ contrast ratios (4.5:1 text, 3:1 large text)
- [ ] Role-based color usage (accent, label, background, fill)
- [ ] Dark mode support (if implemented)

**Spacing**
- [ ] 4/8 grid system adherence
- [ ] Key margins at 16/20/24px
- [ ] Consistent padding and gaps

**Accessibility**
- [ ] `aria-live` regions for dynamic content (PR #49 fix)
- [ ] Keyboard navigation for all interactive elements
- [ ] Screen reader compatibility
- [ ] Focus indicators visible
- [ ] Form labels properly associated
- [ ] Alt text on images
- [ ] Skip navigation link

### 4. Edge Cases (15% weight)

**Network & Loading**
- [ ] Loading states display (loading.tsx spinners)
- [ ] Error boundaries catch component failures
- [ ] Slow network doesn't cause broken UI
- [ ] Multiple rapid clicks on Mark Complete (debounce)

**Data Edge Cases**
- [ ] Dashboard with 0 exercises completed
- [ ] Dashboard with all exercises completed
- [ ] Module with no lessons (if possible)
- [ ] Very long module/lesson names

**Browser & Input**
- [ ] Form validation on login
- [ ] Special characters in code editor
- [ ] Browser back/forward with exercise state
- [ ] Refresh mid-exercise preserves code

**Auth Edge Cases**
- [ ] Expired session handling
- [ ] Accessing protected route while logged out
- [ ] Double dev-login (idempotency)

### 5. UX Sensibility (15% weight)

**Visual Hierarchy**
- [ ] Clear information hierarchy on landing page
- [ ] Progress indicators are intuitive
- [ ] CTAs are visually prominent
- [ ] Error messages are helpful and visible

**Interaction Design**
- [ ] Feedback on button clicks (loading states)
- [ ] Smooth transitions (respecting `prefers-reduced-motion`)
- [ ] No dead-end states (always a way forward)
- [ ] Consistent interaction patterns

**Content Quality**
- [ ] No placeholder text visible
- [ ] Japanese translations complete and natural
- [ ] Error messages are user-friendly
- [ ] Empty states handled gracefully

---

## Scoring Rubric

| Component | Weight | PASS Threshold |
|-----------|--------|---------------|
| Visual Integrity | 25% | 95% Triple-Criteria |
| Functional Correctness | 30% | 95% pass rate, P0=0 |
| Apple HIG Compliance | 15% | 80/100 composite |
| Edge Cases | 15% | 0 crashes |
| UX Sensibility | 15% | Visual 75/100, critical=0 |

**Overall Score**: >= 85 PASS / 65-84 CONDITIONAL PASS / < 65 FAIL

---

## Test Assignment

| Task | Area | Assignee |
|------|------|----------|
| Task #2 | Visual Integrity | visual-tester |
| Task #3 | Functional Correctness | functional-tester |
| Task #4 | Apple HIG Compliance | hig-tester |
| Task #5 | Edge Cases | edge-case-tester |
| Task #6 | UX Sensibility | ux-tester |
| Task #7 | Report Aggregation | qa-lead |
| Task #8 | Final Quality Gate | qa-lead |

## Report Output

Each tester writes their report to `claudedocs/qa/` directory:
- `visual-integrity-report.md`
- `functional-correctness-report.md`
- `hig-compliance-report.md`
- `edge-cases-report.md`
- `ux-sensibility-report.md`
- `qa-summary.md` (aggregated by QA lead)
