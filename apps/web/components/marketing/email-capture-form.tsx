"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/lib/actions/subscribe";

const initialState: SubscribeState = { status: "idle", message: "" };

/**
 * Email capture form for the Headless UI Patterns Masterclass landing page.
 * Uses React 19 useActionState for pending/success/error state management.
 *
 * States: idle → submitting → success (with lesson link) | error | duplicate
 * Includes honeypot bot protection (hidden field).
 *
 * @example
 * <EmailCaptureForm />
 */
export function EmailCaptureForm() {
  const [state, action, isPending] = useActionState(subscribe, initialState);

  if (state.status === "success" || state.status === "duplicate") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto w-full max-w-lg rounded-xl border border-border-subtle bg-surface p-6 text-center"
      >
        <p className="font-display text-xl font-bold text-success">
          {state.status === "duplicate"
            ? "You\u2019re already on the list!"
            : "\u2713 You\u2019re in!"}
        </p>
        <p className="mt-3 text-text-secondary">
          Your free lesson is ready:
        </p>
        <Link
          href="/modules/00-foundation/01-introduction"
          className="mt-2 inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 font-display text-sm font-semibold text-background transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Building a Combobox: Base UI vs Radix
        </Link>
        <p className="mt-4 text-sm text-text-muted">
          We also sent it to your inbox. No spam, ever.
        </p>
        <p className="mt-3 text-sm text-text-muted">
          Know someone building a design system?{" "}
          <button
            type="button"
            onClick={() => {
              navigator.share?.({ url: window.location.href }).catch(() => {
                navigator.clipboard.writeText(window.location.href);
              });
            }}
            className="text-accent underline underline-offset-2 hover:text-accent-hover"
          >
            Share this page
          </button>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="mx-auto w-full max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
        <label htmlFor="email-input" className="sr-only">
          Email address
        </label>
        <input
          id="email-input"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          disabled={isPending}
          aria-invalid={state.status === "error" ? true : undefined}
          aria-describedby={
            state.status === "error" ? "email-error" : undefined
          }
          className="h-12 flex-1 rounded-lg border border-border bg-surface px-4 font-mono text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 sm:rounded-r-none sm:border-r-0"
        />
        {/* Honeypot — hidden from real users, bots fill this */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
        />
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg bg-accent px-6 font-display text-sm font-semibold text-background transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 sm:rounded-l-none"
        >
          {isPending ? "Sending\u2026" : "Get the Free Lesson"}
        </button>
      </div>

      {state.status === "error" && (
        <p
          id="email-error"
          role="alert"
          className="mt-2 text-sm text-error"
        >
          {state.message}
        </p>
      )}

      <p className="mt-3 text-center text-xs text-text-muted">
        One email. One lesson. No spam.
      </p>
    </form>
  );
}
