import { Manrope } from "next/font/google";

/** Fonte do site, usada pelos dois layouts raiz (site por idioma e /admin). */
export const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});
