import { NextResponse, type NextRequest } from "next/server";
import { parseBasicAuth, safeEqual } from "@/lib/auth";

/**
 * Protege /admin com HTTP Basic Auth.
 * Defina ADMIN_PASSWORD (e opcionalmente ADMIN_USER, padrao "admin") no ambiente.
 * Para trocar a senha: altere ADMIN_PASSWORD na Vercel e faca Redeploy.
 */
export const config = {
  matcher: ["/admin/:path*"],
};

export function middleware(request: NextRequest) {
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
