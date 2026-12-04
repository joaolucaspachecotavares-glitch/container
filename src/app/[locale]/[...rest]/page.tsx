import { notFound } from "next/navigation";

/** Qualquer caminho sem pagina cai aqui e mostra o 404 no idioma da URL. */
export default function CatchAll() {
  notFound();
}
