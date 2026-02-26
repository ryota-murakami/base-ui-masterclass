"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

/**
 * Client-side locale switcher that preserves the current page path.
 * Uses next-intl's usePathname to get the locale-stripped path,
 * then navigates to the same path in the alternate locale.
 *
 * @example
 * // On /modules/00-foundation/01-introduction, clicking "JA" navigates to
 * // /ja/modules/00-foundation/01-introduction (not /ja)
 * <LocaleSwitcher />
 */
export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const altLocale = locale === "en" ? "ja" : "en";
  const altLocaleLabel = locale === "en" ? "JA" : "EN";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: altLocale })}
      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-2 text-xs font-mono text-text-muted hover:text-accent transition-colors"
    >
      {altLocaleLabel}
    </button>
  );
}
