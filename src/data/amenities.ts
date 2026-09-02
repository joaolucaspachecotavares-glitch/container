import type { LucideIcon } from "lucide-react";
import {
  Wifi,
  Trees,
  Bike,
  ShieldCheck,
  WashingMachine,
  PackageOpen,
  Sun,
  Dog,
} from "lucide-react";

export interface Amenity {
  icon: LucideIcon;
  label: string;
  /** Detalhe curto e opcional. */
  detail?: string;
}

/**
 * ============================================================================
 *  COMODIDADES - CONTEUDO DEMONSTRATIVO / EM REVISAO
 * ============================================================================
 *  IMPORTANTE: os itens abaixo sao SUGESTOES para revisao do cliente e NAO
 *  devem ser divulgados como confirmados. A secao exibe um aviso nesse sentido
 *  e so aparece se siteConfig.features.showAmenities === true.
 *
 *  Ao confirmar, remova este bloco de comentario e ajuste a lista.
 * ============================================================================
 */
export const amenities: Amenity[] = [
  { icon: Wifi, label: "Internet de alta velocidade", detail: "A confirmar" }, // REVISAR
  { icon: Trees, label: "Areas verdes e paisagismo", detail: "A confirmar" }, // REVISAR
  { icon: Bike, label: "Bicicletario", detail: "A confirmar" }, // REVISAR
  { icon: ShieldCheck, label: "Portaria e acesso controlado", detail: "A confirmar" }, // REVISAR
  { icon: WashingMachine, label: "Lavanderia compartilhada", detail: "A confirmar" }, // REVISAR
  { icon: PackageOpen, label: "Recebimento de encomendas", detail: "A confirmar" }, // REVISAR
  { icon: Sun, label: "Espacos de convivio ao ar livre", detail: "A confirmar" }, // REVISAR
  { icon: Dog, label: "Ambiente pet friendly", detail: "A confirmar" }, // REVISAR
];
