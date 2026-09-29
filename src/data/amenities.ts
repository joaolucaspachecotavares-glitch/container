import type { LucideIcon } from "lucide-react";
import { Wifi, Trees, Bike, ShieldCheck, Sun } from "lucide-react";

export interface Amenity {
  icon: LucideIcon;
  label: string;
  /** Detalhe curto e opcional. */
  detail?: string;
}

/** Comodidades confirmadas pela Box Living. */
export const amenities: Amenity[] = [
  { icon: Wifi, label: "Internet de alta velocidade", detail: "Inclusa no aluguel" },
  { icon: Trees, label: "Áreas verdes e paisagismo" },
  { icon: Bike, label: "Bicicletário" },
  { icon: ShieldCheck, label: "Portaria e acesso controlado" },
  { icon: Sun, label: "Espaços de convívio ao ar livre" },
];
