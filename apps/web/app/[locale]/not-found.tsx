import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

/**
 * Locale-aware 404 page for routes within the [locale] segment.
 * Uses next-intl translations for localized error messages.
 *
 * @returns {Promise<JSX.Element>} The localized 404 error page
 *
 * @example
 * // Triggered by: /ja/nonexistent, /modules/99-invalid
 * // Shows Japanese text on /ja/* routes, English on /en/* routes
 */
export default async function LocaleNotFound() {
  const locale = await getLocale();
  const t = await getTranslations("notFound");

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-bold font-display text-accent mb-2">404</h1>
      <p className="text-lg text-text-secondary mb-8">{t("title")}</p>
      <p className="text-sm text-text-muted mb-8 max-w-md">
        {t("description")}
      </p>
      <Link
        href={`/${locale}`}
        className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-accent text-background text-sm font-semibold hover:bg-accent-hover transition-colors"
      >
        {t("goHome")}
      </Link>
    </div>
  );
}
