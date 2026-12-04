/**
 * O navegador envia o Basic Auth do /admin sozinho, inclusive em formularios
 * postados por outro site. Por isso toda gravacao confere que o pedido veio
 * da propria pagina: o cabecalho Origin precisa ter o mesmo host.
 */
export function isSameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin || !host || origin === "null") return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
