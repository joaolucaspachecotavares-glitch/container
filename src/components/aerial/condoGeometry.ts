/**
 * Geometria do mapa aereo, em metros, projetada em perspectiva para o SVG.
 * Funcoes puras, sem React, para poder testar.
 *
 *  X: largura do lote (0 = muro esquerdo, 16 = muro direito).
 *  Z: profundidade (0 = muro da frente, 31 = muro do fundo; negativo = rua).
 *  H: altura acima do chao.
 *
 * Vista 3/4, como no render: a camera fica alta, na frente e a esquerda do
 * lote. Ela ve o telhado de tudo, as fachadas viradas para a rua (-Z) e as
 * fachadas viradas para a esquerda (-X), onde ficam as varandas do bloco
 * lateral.
 */
import type { CondoUnit } from "@/data/aerial-map";

export const VIEW_W = 800;
export const VIEW_H = 1200;

export const LOT_WIDTH = 16;
export const LOT_DEPTH = 31;
export const FLOOR_H = 2.8;
export const BLOCK_H = FLOOR_H * 2;

/** Giro da camera em torno do eixo vertical. 0 = olhando reto para o fundo. */
const YAW = (34 * Math.PI) / 180;
const COS = Math.cos(YAW);
const SIN = Math.sin(YAW);
const PIVOT_X = LOT_WIDTH / 2;
const PIVOT_Z = LOT_DEPTH / 2;

const SCALE_X = 25;
const SCALE_H = 19;
const PERSP = 0.005;
const DEPTH_NEAR = -23;
const NEAR_Y = 1190;
const HORIZON_Y = -4960;

export type Pt = [number, number];
export type P3 = [number, number, number];

/** Distancia ao longo da direcao da camera: maior = mais longe (mais alto na tela). */
export function depthOf(x: number, z: number): number {
  return (x - PIVOT_X) * SIN + (z - PIVOT_Z) * COS;
}

function acrossOf(x: number, z: number): number {
  return (x - PIVOT_X) * COS - (z - PIVOT_Z) * SIN;
}

/** Fator de perspectiva: 1 perto da rua, menor no fundo. */
export function depthScale(depth: number): number {
  return 1 / (1 + PERSP * (depth - DEPTH_NEAR));
}

export function project(x: number, z: number, h = 0): Pt {
  const s = depthScale(depthOf(x, z));
  return [
    VIEW_W / 2 + acrossOf(x, z) * SCALE_X * s,
    HORIZON_Y + (NEAR_Y - HORIZON_Y) * s - h * SCALE_H * s,
  ];
}

/** Tamanho em pixels de uma medida em metros, no ponto (x, z). */
export function metersToPx(meters: number, x: number, z: number): number {
  return meters * SCALE_X * depthScale(depthOf(x, z));
}

/** Pontos 3D para o atributo `points` de um <polygon>. */
export function poly(points: P3[]): string {
  return points
    .map(([x, z, h]) => {
      const [px, py] = project(x, z, h);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");
}

/** Circulo horizontal (vira elipse na tela). */
export function circlePoly(cx: number, cz: number, r: number, h = 0, n = 24): string {
  const points: P3[] = [];
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2;
    points.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r, h]);
  }
  return poly(points);
}

export interface BoxFaces {
  top: string;
  /** Face virada para a rua (z0). */
  front: string;
  /** Face virada para a esquerda (x0). A camera fica a esquerda de tudo. */
  side: string;
}

export function boxFaces(
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  h0: number,
  h1: number,
): BoxFaces {
  return {
    top: poly([
      [x0, z0, h1],
      [x1, z0, h1],
      [x1, z1, h1],
      [x0, z1, h1],
    ]),
    front: poly([
      [x0, z0, h0],
      [x1, z0, h0],
      [x1, z0, h1],
      [x0, z0, h1],
    ]),
    side: poly([
      [x0, z0, h0],
      [x0, z1, h0],
      [x0, z1, h1],
      [x0, z0, h1],
    ]),
  };
}

/**
 * Transformacao SVG que deita um texto sobre um plano vertical da cena.
 * `plane` "x" = plano de frente (varia em X), "z" = plano lateral (varia em Z).
 * Uma unidade local vale `unit` metros: com 0.02, fontSize 20 = 40 cm.
 */
export function planeMatrix(x: number, z: number, h: number, plane: "x" | "z", unit = 0.02): string {
  const [ox, oy] = project(x, z, h);
  const [ax, ay] = plane === "x" ? project(x + unit, z, h) : project(x, z + unit, h);
  const [ux, uy] = project(x, z, h + unit);
  const f = (n: number) => n.toFixed(4);
  return `matrix(${f(ax - ox)} ${f(ay - oy)} ${f(ox - ux)} ${f(oy - uy)} ${f(ox)} ${f(oy)})`;
}

/** Bloco da frente: 4 unidades lado a lado, varandas viradas para a rua. */
export const FRONT_BLOCK = { x0: 1.5, x1: 13.5, z0: 7.8, z1: 14, balconyZ0: 6.9, slots: 4 };

/** Bloco lateral: 4 unidades em fila, varandas viradas para o jardim (esquerda). */
export const SIDE_BLOCK = { x0: 9.8, x1: 13.4, z0: 14.2, z1: 27.8, balconyX0: 8.9, slots: 4 };

/** Area de lazer (churrasqueira): id do botao, ponto do botao e centro do zoom. */
export const BBQ_ID = "lazer";
export const BBQ_PIN: P3 = [6.0, 28.3, 2.8];
export const BBQ_FOCUS: P3 = [6.2, 28.4, 1.2];

/** Fachada da unidade (a parte clicavel), em pontos 3D. */
export function unitFace(unit: Pick<CondoUnit, "block" | "floor" | "slot">): P3[] {
  const h0 = unit.floor * FLOOR_H;
  const h1 = h0 + FLOOR_H;
  if (unit.block === "frente") {
    const { x0, x1, z0, slots } = FRONT_BLOCK;
    const w = (x1 - x0) / slots;
    const a = x0 + w * unit.slot;
    const b = a + w;
    return [
      [a, z0, h0],
      [b, z0, h0],
      [b, z0, h1],
      [a, z0, h1],
    ];
  }
  const { x0, z0, z1, slots } = SIDE_BLOCK;
  const d = (z1 - z0) / slots;
  const c = z0 + d * unit.slot;
  const e = c + d;
  return [
    [x0, c, h0],
    [x0, e, h0],
    [x0, e, h1],
    [x0, c, h1],
  ];
}

/** Centro, em pixels, de um poligono 3D. */
export function centroid(points: P3[]): Pt {
  const projected = points.map(([x, z, h]) => project(x, z, h));
  const sx = projected.reduce((sum, [x]) => sum + x, 0);
  const sy = projected.reduce((sum, [, y]) => sum + y, 0);
  return [sx / projected.length, sy / projected.length];
}

/** Area em pixels de um poligono 3D projetado (formula do cadarco). */
export function projectedArea(points: P3[]): number {
  const p = points.map(([x, z, h]) => project(x, z, h));
  let sum = 0;
  for (let i = 0; i < p.length; i += 1) {
    const [x1, y1] = p[i];
    const [x2, y2] = p[(i + 1) % p.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}
