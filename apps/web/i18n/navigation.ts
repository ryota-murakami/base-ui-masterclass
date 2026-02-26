import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Locale-aware navigation utilities created from the routing configuration.
 * These wrappers automatically handle locale prefixes and path resolution.
 *
 * @example
 * // In Client Components:
 * import { Link, usePathname, useRouter } from "@/i18n/navigation";
 * const pathname = usePathname(); // returns path without locale prefix
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
