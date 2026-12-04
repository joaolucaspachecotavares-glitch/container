/**
 * Eventos de medição (spec, seção 8). Sem GA carregado (sem ID ou sem aceite de
 * cookies), não faz nada: o site funciona igual.
 */
export type AnalyticsEvent = "unit_click" | "whatsapp_click" | "available_filter" | "language_change";

type Params = Record<string, string | number | boolean>;
type GtagHost = { gtag?: (..._args: unknown[]) => void } | undefined;

export function track(
  event: AnalyticsEvent,
  params: Params = {},
  host: GtagHost = typeof window === "undefined" ? undefined : (window as unknown as GtagHost),
): void {
  if (typeof host?.gtag === "function") host.gtag("event", event, params);
}
