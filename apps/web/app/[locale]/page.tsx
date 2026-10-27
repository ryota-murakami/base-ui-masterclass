import { ExternalLink } from "@/components/ui/external-link";
import { EmailCaptureForm } from "@/components/marketing/email-capture-form";

/**
 * Phase 1 validation landing page for the Headless UI Patterns Masterclass.
 * 3-section focused page: Hero + Free Lesson Preview + About the Author.
 *
 * Server Component shell with client EmailCaptureForm island.
 * English only for Phase 1 (/ja/ redirects to / via proxy.ts).
 *
 * @example
 * // Visit http://localhost:3741 to see the landing page
 */
export default function HomePage() {
  return (
    <>
      {/* CSS-only keyframe animations (inline style for Server Component) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes hero-gradient {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
            @keyframes fade-in-up {
              from { opacity: 0; transform: translateY(24px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes pulse-glow {
              0%, 100% { opacity: 0.4; }
              50% { opacity: 0.7; }
            }
            .animate-hero-gradient {
              background-size: 200% 200%;
              animation: hero-gradient 8s ease infinite;
            }
            .animate-fade-in {
              animation: fade-in-up 0.8s ease-out both;
            }
            .animate-fade-in-delay-1 {
              animation: fade-in-up 0.8s ease-out 0.15s both;
            }
            .animate-fade-in-delay-2 {
              animation: fade-in-up 0.8s ease-out 0.3s both;
            }
            .animate-fade-in-delay-3 {
              animation: fade-in-up 0.8s ease-out 0.45s both;
            }
            .animate-pulse-glow {
              animation: pulse-glow 4s ease-in-out infinite;
            }
          `,
        }}
      />

      <main className="min-h-screen overflow-x-hidden">
        {/* ================================================================ */}
        {/*  SECTION 1: HERO + EMAIL CAPTURE                                 */}
        {/* ================================================================ */}
        <section className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 py-32">
          {/* Animated gradient orb */}
          <div
            aria-hidden="true"
            className="animate-hero-gradient pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(232,185,49,0.08) 0%, rgba(232,185,49,0.02) 40%, transparent 70%)",
              backgroundSize: "200% 200%",
            }}
          />
          {/* Secondary subtle glow */}
          <div
            aria-hidden="true"
            className="animate-pulse-glow pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,185,49,0.06) 0%, transparent 70%)",
            }}
          />

          <div className="mx-auto max-w-4xl text-center">
            <p className="animate-fade-in mb-6 font-mono text-sm uppercase tracking-[0.25em] text-accent">
              Free lesson &mdash; no signup wall
            </p>

            <h1 className="animate-fade-in-delay-1 font-display text-5xl font-800 leading-[0.92] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              Master{" "}
              <span className="text-accent">Headless UI</span>
              <br />
              Patterns
            </h1>

            <p className="animate-fade-in-delay-2 mx-auto mt-8 max-w-2xl font-body text-lg leading-relaxed text-text-secondary md:text-xl">
              The same 5 patterns power Base UI, Radix, and every headless
              library. Learn them once. Apply them everywhere.
            </p>

            {/* Stats row */}
            <div className="animate-fade-in-delay-2 mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono text-sm text-text-muted">
              <span>5 Core Patterns</span>
              <span
                aria-hidden="true"
                className="hidden text-border sm:inline"
              >
                /
              </span>
              <span>3 Libraries Compared</span>
              <span
                aria-hidden="true"
                className="hidden text-border sm:inline"
              >
                /
              </span>
              <span>Side-by-Side</span>
            </div>

            {/* Email capture form */}
            <div className="animate-fade-in-delay-3 mt-12">
              <EmailCaptureForm />
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/*  SECTION 2: FREE LESSON PREVIEW                                  */}
        {/* ================================================================ */}
        <section className="border-t border-border-subtle px-6 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Inside the Free Lesson
            </p>
            <h2 className="font-display text-3xl font-700 tracking-tight md:text-4xl lg:text-5xl">
              Same Component. Two Libraries.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-text-secondary">
              See the same Combobox built two ways. The pattern is the same.
              The API isn&apos;t. That&apos;s what this course teaches.
            </p>

            {/* Side-by-side code comparison */}
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {/* Base UI example */}
              <div className="rounded-xl border border-border-subtle bg-surface overflow-hidden">
                <div className="border-b border-border-subtle px-4 py-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Base UI
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-text-secondary">
                  <code>{`<Combobox.Root>
  <Combobox.Control>
    <Combobox.Input />
    <Combobox.Trigger />
  </Combobox.Control>
  <Combobox.Portal>
    <Combobox.Positioner>
      <Combobox.Popup>
        <Combobox.Option />
      </Combobox.Popup>
    </Combobox.Positioner>
  </Combobox.Portal>
</Combobox.Root>`}</code>
                </pre>
              </div>

              {/* Radix example */}
              <div className="rounded-xl border border-border-subtle bg-surface overflow-hidden">
                <div className="border-b border-border-subtle px-4 py-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Radix
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-text-secondary">
                  <code>{`<Combobox.Root>
  <Combobox.Anchor>
    <Combobox.Input />
    <Combobox.Trigger />
  </Combobox.Anchor>
  <Combobox.Portal>
    <Combobox.Content>
      <Combobox.Item />
    </Combobox.Content>
  </Combobox.Portal>
</Combobox.Root>`}</code>
                </pre>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-text-muted">
              Compound components, portals, positioning &mdash; the same
              building blocks, different naming. The lesson walks through every
              decision.
            </p>
          </div>
        </section>

        {/* ================================================================ */}
        {/*  SECTION 3: ABOUT THE AUTHOR                                     */}
        {/* ================================================================ */}
        <section className="border-t border-border-subtle px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-border-subtle bg-surface p-8 md:p-10">
              <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-accent">
                About the Author
              </p>
              <h2 className="font-display text-2xl font-700 tracking-tight md:text-3xl">
                Built by Ryota Murakami
              </h2>
              <p className="mt-4 font-body text-lg leading-relaxed text-text-secondary">
                Open source contributor and frontend engineer. Building tools
                for the React ecosystem. Creator of this course and the
                infrastructure behind it.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <ExternalLink
                  href="https://github.com/laststance"
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm text-text-muted transition-colors hover:text-text-primary"
                >
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  github.com/laststance
                </ExternalLink>
              </div>

              {/* Secondary email capture */}
              <div className="mt-8 border-t border-border-subtle pt-8">
                <p className="mb-4 text-sm text-text-muted">
                  Get the free comparison lesson:
                </p>
                <EmailCaptureForm />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/*  FOOTER                                                          */}
        {/* ================================================================ */}
        <footer className="border-t border-border-subtle px-6 py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
            <p className="font-mono text-sm text-text-muted">
              &copy; {new Date().getFullYear()} Headless UI Patterns
              Masterclass
            </p>
            <nav
              aria-label="Footer links"
              className="flex items-center gap-6"
            >
              <ExternalLink
                href="https://github.com/laststance/base-ui-masterclass"
                className="inline-flex min-h-[44px] items-center font-mono text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                GitHub
              </ExternalLink>
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
