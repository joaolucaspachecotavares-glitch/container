import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";

/**
 * URLs por idioma. O português fica sem prefixo (`/`, `/studios/...`); espanhol e
 * inglês ganham `/es` e `/en`. Internamente toda página vive em `app/[locale]`:
 * o middleware reescreve o caminho sem prefixo para `/pt/...`.
 */

/** Caminho da página `path` (ex.: "/", "/studios/x", "/#faq") no idioma `locale`. */
export function localePath(locale: Locale, path: string): string {
  const hashAt = path.indexOf("#");
  const base = hashAt === -1 ? path : path.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : path.slice(hashAt);
  if (locale === DEFAULT_LOCALE) return `${base || "/"}${hash}`;
  return `/${locale}${base === "/" || base === "" ? "" : base}${hash}`;
}

/** Idioma e caminho sem o prefixo. Só o primeiro segmento inteiro conta como idioma. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (isLocale(first)) return { locale: first, path: `/${rest.join("/")}` };
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

/** A mesma página em outro idioma. */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localePath(target, stripLocale(pathname).path);
}

export type LocaleRoute = { action: "next" } | { action: "redirect" | "rewrite"; path: string };

/** Áreas que não são páginas do site e nunca passam pela regra de idioma. */
const OUTSIDE = ["/admin", "/api", "/og", "/_next", "/_vercel"];

/** O que o middleware faz com um caminho pedido pelo navegador. */
export function routeLocale(pathname: string): LocaleRoute {
  const outside = OUTSIDE.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const lastSegment = pathname.slice(pathname.lastIndexOf("/") + 1);
  if (outside || lastSegment.includes(".")) return { action: "next" };

  const [, first] = pathname.split("/");
  if (first === DEFAULT_LOCALE) return { action: "redirect", path: stripLocale(pathname).path };
  if (isLocale(first)) return { action: "next" };
  return { action: "rewrite", path: `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}` };
}
