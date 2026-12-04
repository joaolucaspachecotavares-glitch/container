import { NextResponse, type NextRequest } from "next/server";
import { routeLocale } from "@/i18n/paths";
import { parseBasicAuth, safeEqual } from "@/lib/auth";

/**
 * 1. Protege /admin com HTTP Basic Auth.
 *    Defina ADMIN_PASSWORD (e opcionalmente ADMIN_USER, padrao "admin") no ambiente.
 *    Para trocar a senha: altere ADMIN_PASSWORD na Vercel e faca Redeploy.
 * 2. Idioma pela URL: "/" e "/studios/..." servem o portugues (reescrita interna para
 *    /pt/...), "/pt/..." redireciona (301) para o caminho sem prefixo, /es e /en passam.
 */
export const config = {
  // Fora: arquivos internos do Next, API, imagem social, metricas da Vercel
  // (/_vercel/insights e /_vercel/speed-insights) e qualquer arquivo com extensao.
  matcher: ["/((?!_next/|_vercel/|api/|og/|.*\\..*).*)"],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return adminAuth(request);

  const route = routeLocale(pathname);
  if (route.action === "next") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = route.path;
  return route.action === "redirect" ? NextResponse.redirect(url, 301) : NextResponse.rewrite(url);
}

function adminAuth(request: NextRequest) {
  const expectedPass = process.env.ADMIN_PASSWORD;
  const expectedUser = process.env.ADMIN_USER || "admin";

  if (!expectedPass) {
    return new NextResponse(
      "Painel indisponivel: defina a variavel de ambiente ADMIN_PASSWORD.",
      { status: 503 },
    );
  }

  const credentials = parseBasicAuth(request.headers.get("authorization"));
  if (credentials) {
    // Compara usuario e senha sempre (sem curto-circuito) e em tempo constante.
    const userOk = safeEqual(credentials.user, expectedUser);
    const passOk = safeEqual(credentials.pass, expectedPass);
    if (userOk && passOk) return NextResponse.next();
  }

  return new NextResponse("Autenticacao necessaria.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Box Living Admin", charset="UTF-8"',
    },
  });
}
