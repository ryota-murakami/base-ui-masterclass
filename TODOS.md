# TODOS

## Phase 1: Validation Sprint

### Post-signup flow (thank-you state + welcome email content)
**What:** Design the success state after email capture — thank-you message, next step CTA ("Check your inbox for the free lesson"), and welcome email content template.
**Why:** The outside voice flagged that users get abandoned after signup. First impression of the course brand. A blank "success" message erodes trust at the moment of highest engagement.
**Depends on:** Email capture form (core Phase 1 implementation) must work first.
**Design specs (from /plan-design-review):**
- Success state: form transforms into confirmation card with direct link to free lesson + "We also sent it to your inbox" + share CTA
- Welcome email must: (1) deliver free lesson link, (2) reinforce brand ("Headless UI Patterns Masterclass"), (3) set expectations ("We'll share new patterns as we build them")
- Use `text-success` (#4ade80) for checkmark, `role="status"` + `aria-live="polite"` for screen readers

### Verify Resend Contacts API duplicate handling
**What:** Research what Resend returns when creating a contact that already exists (200? 409? upsert?). Handle accordingly in the Server Action — either catch specific error codes or treat all 2xx as success.
**Why:** Without knowing the API behavior, the duplicate email test case is a guess. Users who try to re-subscribe could see a confusing error.
**Depends on:** Resend API key must be set up to test.
**Design spec (from /plan-design-review):** Duplicate should show "You're already on the list! Check your inbox for the free lesson." — treat as success, not error.

### Create DESIGN.md for "Void to Form" design system
**What:** Formalize the design tokens from `globals.css` into a DESIGN.md document. Color palette, typography scale (Bricolage Grotesque display, Source Serif 4 body, Fira Code mono), spacing (4/8 grid, 24px page), radius (4/8/12/20px), animation rules, component patterns (card, button, input).
**Why:** Every design review starts by checking for DESIGN.md. Without it, design decisions are scattered across CSS and code comments. A formalized doc makes future reviews faster and keeps implementations consistent.
**Depends on:** Nothing. Not blocking Phase 1 but should happen soon.

### Add rate limiting to email capture Server Action
**What:** Add basic rate limiting (5 submissions per IP per hour) to the subscribe Server Action. In-memory Map for Phase 1, upgrade to Vercel KV if needed.
**Why:** Honeypot catches basic bots but sophisticated bots and scripted abuse can still flood the Resend audience. Rate limiting is the second line of defense for validation data integrity.
**Depends on:** Email capture form must be built first. Phase 1.5 priority (not blocking Phase 1 launch).
