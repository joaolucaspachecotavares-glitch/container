/**
 * Concatena classes condicionais sem dependencias externas.
 * Aceita strings, false, null, undefined.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
