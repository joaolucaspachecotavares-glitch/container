import type { LucideIcon } from "lucide-react";
import { Wifi, Trees, Bike, ShieldCheck, Sun } from "lucide-react";
import type { L10n } from "@/i18n/locales";

export interface Amenity {
  icon: LucideIcon;
  label: L10n;
  /** Detalhe curto e opcional. */
  detail?: L10n;
}

/** Comodidades confirmadas pela Box Living. */
export const amenities: Amenity[] = [
  {
    icon: Wifi,
    label: {
      pt: "Internet de alta velocidade",
      es: "Internet de alta velocidad",
      en: "High-speed internet",
    },
    detail: {
      pt: "Inclusa no aluguel",
      es: "Incluida en el alquiler",
      en: "Included in the rent",
    },
  },
  {
    icon: Trees,
    label: {
      pt: "Áreas verdes e paisagismo",
      es: "Áreas verdes y paisajismo",
      en: "Green areas and landscaping",
    },
  },
  {
    icon: Bike,
    label: {
      pt: "Bicicletário",
      es: "Estacionamiento para bicicletas",
      en: "Bike parking",
    },
  },
  {
    icon: ShieldCheck,
    label: {
      pt: "Portaria e acesso controlado",
      es: "Portería y acceso controlado",
      en: "Concierge and controlled access",
    },
  },
  {
    icon: Sun,
    label: {
      pt: "Espaços de convívio ao ar livre",
      es: "Espacios de convivencia al aire libre",
      en: "Outdoor gathering spaces",
    },
  },
];
