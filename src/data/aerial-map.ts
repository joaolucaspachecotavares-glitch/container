/**
 * ============================================================================
 *  UNIDADES DO MAPA AEREO DO CONDOMINIO
 * ============================================================================
 *  O mapa e desenhado em codigo (src/components/aerial/). Cada unidade fica
 *  em um dos dois blocos:
 *  - "frente": 8 unidades viradas para a rua (4 embaixo + 4 em cima).
 *  - "lado":   8 unidades no lado direito, com varandas para o jardim.
 *  `slot` conta da esquerda para a direita (frente) ou da rua para o fundo
 *  (lado). `floor` 0 = terreo, 1 = superior.
 *  - `studioId` liga a unidade a um studio de src/data/studios.ts.
 *    Sem ele, a unidade aparece como "Em breve" e nao e clicavel.
 *  - `video` e o tour da unidade mobiliada com a vista. Sem `video`, o site
 *    mostra "Video em breve".
 * ============================================================================
 */

export type CondoBlock = "frente" | "lado";

export interface CondoUnit {
  /** Numero exibido no site, ex.: "101". */
  id: string;
  block: CondoBlock;
  floor: 0 | 1;
  slot: number;
  studioId?: string;
  video?: { src: string; poster?: string };
}

const SLOTS = [0, 1, 2, 3] as const;
const FLOORS = [0, 1] as const;

function unitsOf(block: CondoBlock, firstSlotNumber: number, studioId: string): CondoUnit[] {
  return FLOORS.flatMap((floor) =>
    SLOTS.map((slot) => ({
      id: `${floor + 1}${String(firstSlotNumber + slot).padStart(2, "0")}`,
      block,
      floor,
      slot,
      studioId,
    })),
  );
}

// Todas as unidades sao o mesmo studio de 20 m2.
const STUDIO_ID = "studio-compacto";

export const condoUnits: CondoUnit[] = [
  ...unitsOf("frente", 1, STUDIO_ID),
  ...unitsOf("lado", 5, STUDIO_ID),
];
