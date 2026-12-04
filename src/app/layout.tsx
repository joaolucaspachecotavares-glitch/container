import type { ReactNode } from "react";

/**
 * Layout raiz "vazio". O <html> fica em app/[locale]/layout.tsx (com o idioma da URL)
 * e em app/admin/layout.tsx. Este arquivo existe para o Next montar as paginas 404:
 * sem ele, o notFound() das paginas por idioma cai na tela de erro generica.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
