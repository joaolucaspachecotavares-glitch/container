import { NextResponse, type NextRequest } from "next/server";

/**
 * Protege /admin com HTTP Basic Auth.
 * Defina ADMIN_PASSWORD (e opcionalmente ADMIN_USER, padrao "admin") no ambiente.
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

  const header = request.headers.get("authorization");
  if (header?.startsWith("Basic ")) {
    let decoded = "";
    try {
      decoded = atob(header.slice(6));
    } catch {
      decoded = "";
    }
    const index = decoded.indexOf(":");
    const user = index >= 0 ? decoded.slice(0, index) : "";
    const pass = index >= 0 ? decoded.slice(index + 1) : "";
    if (user === expectedUser && pass === expectedPass) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Autenticacao necessaria.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Box Living Admin", charset="UTF-8"',
    },
  });
}
