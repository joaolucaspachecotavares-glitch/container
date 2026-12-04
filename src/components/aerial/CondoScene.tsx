"use client";

import { memo, type KeyboardEvent } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import {
  BBQ_ID,
  BBQ_PIN,
  BLOCK_H,
  FLOOR_H,
  FRONT_BLOCK,
  SIDE_BLOCK,
  VIEW_H,
  VIEW_W,
  boxFaces,
  centroid,
  circlePoly,
  depthOf,
  metersToPx,
  planeMatrix,
  poly,
  project,
  type P3,
  type Pt,
} from "./condoGeometry";

/* ---------- Paleta noturna, tirada do render ---------- */
const C = {
  bg: "#1a231b",
  street: "#2b2f31",
  lane: "#bdb59c",
  sidewalk: "#4a4944",
  curb: "#6a675e",
  apron: "#57564f",
  paving: "#4a4842",
  pavers: "#54524b",
  gravel: "#3a3833",
  corridor: "#46443e",
  lawn: "#3a5530",
  lawnDark: "#30492a",
  bbqDeck: "#5c4736",
  stone: "#8f8a7c",
  wallTop: "#d9d3c5",
  wallFront: "#bfb8a8",
  wallSide: "#a49d8d",
  neighborTop: "#3b403a",
  neighborFront: "#30342f",
  neighborSide: "#272b27",
  body: "#262a27",
  bodySide: "#2e332e",
  band: "#363b36",
  roof: "#5d7849",
  roofRib: "#4b653a",
  roofSeam: "#3a5130",
  roofEdge: "#86a26c",
  deckTop: "#7c5e43",
  deckFront: "#553f2c",
  slabTop: "#5f5142",
  slabFront: "#2c2823",
  rail: "#141514",
  railGlass: "rgba(190,215,225,0.14)",
  frame: "#121312",
  leaf: "#2d4726",
  leafMid: "#3e6030",
  leafLight: "#5a8240",
  trunk: "#3a2b1f",
  pot: "#6f665a",
  wood: "#8a6a4a",
  woodDark: "#5e4632",
  cushion: "#dccfb5",
  stairTop: "#8d7d69",
  stairFront: "#3e352c",
  stairSide: "#2e2821",
  lamp: "#ffd696",
  sign: "#2a211a",
  signText: "#f3e7d0",
  gate: "#3b2d22",
  label: "#f8f1e3",
  labelStroke: "#0e130e",
} as const;

const LABELS = {
  front: {
    pt: "8 unidades de frente\n(4 embaixo + 4 em cima)",
    es: "8 unidades al frente\n(4 abajo + 4 arriba)",
    en: "8 front units\n(4 below + 4 above)",
  },
  side: {
    pt: "8 unidades de lado\n(4 embaixo + 4 em cima)\ncom varandas para o\nlado esquerdo (jardim)",
    es: "8 unidades laterales\n(4 abajo + 4 arriba)\ncon balcones hacia el\nlado izquierdo (jardín)",
    en: "8 side units\n(4 below + 4 above)\nwith balconies facing\nthe garden (left)",
  },
  bbq: {
    pt: "Churrasqueira e\nbanheiro de apoio",
    es: "Parrilla y\nbaño de apoyo",
    en: "Barbecue and\nsupport restroom",
  },
  gapLeft: { pt: "1,50 m (livre)", es: "1,50 m (libre)", en: "1.50 m (clear)" },
  gapRight: { pt: "2,50 m (livre)", es: "2,50 m (libre)", en: "2.50 m (clear)" },
} satisfies Record<string, L10n>;

/* ---------- Primitivas ---------- */
type Spec = [number, number, number, number, number, number];

function frontQuad(x0: number, x1: number, z: number, h0: number, h1: number): string {
  return poly([
    [x0, z, h0],
    [x1, z, h0],
    [x1, z, h1],
    [x0, z, h1],
  ]);
}

function sideQuad(x: number, z0: number, z1: number, h0: number, h1: number): string {
  return poly([
    [x, z0, h0],
    [x, z1, h0],
    [x, z1, h1],
    [x, z0, h1],
  ]);
}

function flat(x0: number, x1: number, z0: number, z1: number, h = 0): string {
  return poly([
    [x0, z0, h],
    [x1, z0, h],
    [x1, z1, h],
    [x0, z1, h],
  ]);
}

interface BoxProps {
  b: Spec;
  top: string;
  front: string;
  side?: string;
  edge?: string;
}

function Box({ b, top, front, side, edge = "rgba(0,0,0,0.35)" }: BoxProps) {
  const f = boxFaces(...b);
  return (
    <g stroke={edge} strokeWidth={0.6} strokeLinejoin="round">
      <polygon points={f.side} fill={side ?? front} />
      <polygon points={f.front} fill={front} />
      <polygon points={f.top} fill={top} />
    </g>
  );
}

interface SegProps {
  a: P3;
  b: P3;
  stroke: string;
  width?: number;
  dash?: string;
  opacity?: number;
}

function Seg({ a, b, stroke, width = 1, dash, opacity }: SegProps) {
  const [x1, y1] = project(...a);
  const [x2, y2] = project(...b);
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={stroke}
      strokeWidth={width}
      strokeDasharray={dash}
      strokeLinecap="round"
      opacity={opacity}
    />
  );
}

/** Luz pontual: brilho quente em volta de um ponto 3D. */
function Glow({ x, z, h, r, fill = "url(#condo-glow)" }: { x: number; z: number; h: number; r: number; fill?: string }) {
  const [cx, cy] = project(x, z, h);
  return <circle cx={cx} cy={cy} r={metersToPx(r, x, z)} fill={fill} />;
}

/** Arandela: ponto claro com brilho. */
function Sconce({ x, z, h }: { x: number; z: number; h: number }) {
  const [cx, cy] = project(x, z, h);
  return (
    <g>
      <circle cx={cx} cy={cy} r={metersToPx(1.1, x, z)} fill="url(#condo-glow)" />
      <circle cx={cx} cy={cy} r={metersToPx(0.09, x, z)} fill={C.lamp} />
    </g>
  );
}

/** Copa de arvore vista de cima: varias bolas sobrepostas. */
function Tree({ x, z, r, trunk, lush = false }: { x: number; z: number; r: number; trunk: number; lush?: boolean }) {
  const [gx, gy] = project(x, z, 0);
  const [cx, cy] = project(x, z, trunk + r * 0.5);
  const pr = metersToPx(r, x, z);
  const blobs: Array<[number, number, number, string]> = lush
    ? [
        [-0.45, 0.05, 0.62, C.leaf],
        [0.45, 0.1, 0.62, C.leaf],
        [0, -0.4, 0.66, C.leaf],
        [-0.25, 0.3, 0.55, C.leafMid],
        [0.3, -0.15, 0.55, C.leafMid],
        [-0.35, -0.35, 0.45, C.leafMid],
        [-0.3, -0.45, 0.3, C.leafLight],
        [0.15, -0.55, 0.25, C.leafLight],
        [-0.55, -0.1, 0.22, C.leafLight],
      ]
    : [
        [0, 0, 1, C.leaf],
        [-0.25, -0.2, 0.68, C.leafMid],
        [0.35, 0.1, 0.5, C.leafMid],
        [-0.35, -0.4, 0.32, C.leafLight],
      ];
  return (
    <g>
      <polygon points={circlePoly(x + r * 0.35, z + r * 0.2, r * 0.95)} fill="rgba(0,0,0,0.32)" />
      <line x1={gx} y1={gy} x2={cx} y2={cy} stroke={C.trunk} strokeWidth={Math.max(2, pr * 0.12)} strokeLinecap="round" />
      {blobs.map(([dx, dy, k, fill], i) => (
        <circle key={i} cx={cx + dx * pr} cy={cy + dy * pr} r={pr * k} fill={fill} />
      ))}
    </g>
  );
}

/** Vaso com planta. */
function Plant({ x, z, h = 0, size = 0.45 }: { x: number; z: number; h?: number; size?: number }) {
  const [cx, cy] = project(x, z, h + size * 1.6);
  const pr = metersToPx(size, x, z);
  return (
    <g>
      <Box b={[x - size * 0.45, x + size * 0.45, z - size * 0.45, z + size * 0.45, h, h + size]} top={C.pot} front={C.pot} side="#5a5247" edge="none" />
      <circle cx={cx} cy={cy} r={pr} fill={C.leafMid} />
      <circle cx={cx - pr * 0.3} cy={cy - pr * 0.3} r={pr * 0.55} fill={C.leafLight} />
    </g>
  );
}

/** Arbusto baixo. */
function Shrub({ x, z, r = 0.32 }: { x: number; z: number; r?: number }) {
  const [cx, cy] = project(x, z, r);
  const pr = metersToPx(r, x, z);
  return (
    <g>
      <circle cx={cx} cy={cy} r={pr} fill={C.leaf} />
      <circle cx={cx - pr * 0.25} cy={cy - pr * 0.3} r={pr * 0.55} fill={C.leafMid} />
    </g>
  );
}

/* ---------- Entorno ---------- */
type NeighborSpec = { b: Spec; lit?: boolean };

const NEIGHBORS: NeighborSpec[] = (
  [
  { b: [-12, -2.5, 1, 9, 0, 4.8], lit: true },
  { b: [-11, -2.5, 12, 20, 0, 6.2] },
  { b: [-12, -2.5, 23, 31, 0, 5], lit: true },
  { b: [-8, 2, 34, 42, 0, 6.2], lit: true },
  { b: [4, 13, 34.5, 41, 0, 5] },
  { b: [15, 24, 33.5, 41, 0, 6.5], lit: true },
  { b: [18.5, 27, 1, 9, 0, 5] },
  { b: [18.5, 27, 12, 20, 0, 6.5], lit: true },
  { b: [18.5, 27, 23, 31, 0, 4.6] },
  ] satisfies NeighborSpec[]
).sort((p, q) => depthOf(q.b[0], q.b[2]) - depthOf(p.b[0], p.b[2]));

type TreeSpec = [number, number, number, number];

/** Arvores atras do muro do fundo e a direita: desenhadas antes dos muros. */
const FAR_TREES: TreeSpec[] = (
  [
    [2.5, 33.2, 2.3, 3.2],
    [9, 33.6, 2.1, 3],
    [14.6, 33.2, 2.4, 3.2],
    [-3.5, 32, 2, 3],
    [17.7, 6, 1.8, 2.6],
    [17.9, 17, 2.2, 3],
    [17.6, 27, 1.9, 2.8],
  ] satisfies TreeSpec[]
).sort((p, q) => depthOf(q[0], q[1]) - depthOf(p[0], p[1]));

/** Arvores a esquerda do lote: ficam entre a camera e o lote. */
const LEFT_TREES: TreeSpec[] = [
  [-1.8, 24, 1.9, 2.8],
  [-1.9, 13, 2.1, 3],
  [-2.8, 2.6, 1.7, 2.6],
];

const STREET_TREES: TreeSpec[] = [
  [18.2, -1.1, 1.6, 2.6],
  [-4.2, -1.1, 1.5, 2.6],
];

function Neighbor({ b, lit }: { b: Spec; lit?: boolean }) {
  const [x0, , z0] = b;
  return (
    <g>
      <Box b={b} top={C.neighborTop} front={C.neighborFront} side={C.neighborSide} edge="rgba(0,0,0,0.5)" />
      {lit && (
        <>
          <polygon points={frontQuad(x0 + 1.2, x0 + 2.6, z0, 3.2, 4.2)} fill="#e7b46a" opacity={0.75} />
          <polygon points={frontQuad(x0 + 4, x0 + 5.2, z0, 0.9, 2)} fill="#e7b46a" opacity={0.55} />
        </>
      )}
    </g>
  );
}

function Ground() {
  const lanes = Array.from({ length: 26 }, (_, i) => -34 + i * 3.2);
  const paverLines = Array.from({ length: 6 }, (_, i) => 1.1 + i);
  return (
    <g>
      <polygon points={flat(-60, 70, -14, -9.2)} fill={C.sidewalk} />
      <polygon points={flat(-60, 70, -9.2, -1.8)} fill={C.street} />
      {lanes.map((x) => (
        <polygon key={x} points={flat(x, x + 1.7, -5.6, -5.4, 0.01)} fill={C.lane} opacity={0.5} />
      ))}
      <polygon points={flat(-60, 70, -1.8, -0.3)} fill={C.sidewalk} />
      <Seg a={[-60, -1.8, 0.03]} b={[70, -1.8, 0.03]} stroke={C.curb} width={1.4} />
      <polygon points={flat(4.8, 12.4, -1.8, -0.3, 0.01)} fill={C.apron} />

      <polygon points={flat(0, 16, 0, 31)} fill={C.paving} />
      <polygon points={flat(0.2, 15.8, 0.1, 6.9, 0.01)} fill={C.pavers} />
      {paverLines.map((z) => (
        <Seg key={z} a={[0.2, z, 0.02]} b={[15.8, z, 0.02]} stroke="rgba(0,0,0,0.18)" width={0.6} />
      ))}
      <polygon points={flat(0, 1.5, 6.9, 14.2, 0.01)} fill={C.gravel} />
      <polygon points={flat(13.5, 16, 6.9, 31, 0.01)} fill={C.corridor} />
      <polygon points={flat(9.8, 16, 27.8, 31, 0.01)} fill={C.corridor} />
      <polygon points={flat(0, 8.9, 14.2, 26.3, 0.01)} fill={C.lawn} />
      <polygon points={circlePoly(2.2, 16.2, 1.6, 0.015)} fill={C.lawnDark} opacity={0.6} />
      <polygon points={circlePoly(7.4, 24.6, 1.4, 0.015)} fill={C.lawnDark} opacity={0.6} />
      <polygon points={flat(0.3, 9.6, 26.3, 30.9, 0.01)} fill={C.bbqDeck} />
      {Array.from({ length: 9 }, (_, i) => 26.7 + i * 0.5).map((z) => (
        <Seg key={z} a={[0.3, z, 0.02]} b={[9.6, z, 0.02]} stroke="rgba(0,0,0,0.2)" width={0.5} />
      ))}

      {/* Planteiros entre as vagas */}
      {[4.0, 7.8, 11.6].map((x) => (
        <polygon key={x} points={flat(x, x + 0.4, 1.3, 6.1, 0.02)} fill={C.lawnDark} />
      ))}

      {/* Pisantes: corredor de 1,50 m ate o jardim e o caminho da churrasqueira */}
      {Array.from({ length: 8 }, (_, i) => 7.2 + i * 0.9).map((z) => (
        <polygon key={z} points={flat(0.35, 1.15, z, z + 0.5, 0.03)} fill={C.stone} />
      ))}
      {(
        [
          [0.9, 14.9],
          [1.3, 15.9],
          [1.9, 16.8],
          [2.1, 22.4],
          [1.9, 23.4],
          [1.8, 24.4],
          [2.0, 25.4],
        ] as const
      ).map(([x, z]) => (
        <polygon key={`${x}-${z}`} points={flat(x - 0.35, x + 0.35, z - 0.25, z + 0.25, 0.03)} fill={C.stone} />
      ))}

      {/* Lareira externa: piso de pedra e o brilho do fogo */}
      <polygon points={circlePoly(4.6, 19.6, 2.1, 0.03)} fill="#5c5850" />
      <polygon points={circlePoly(4.6, 19.6, 3.6, 0.04)} fill="url(#condo-fire)" />
    </g>
  );
}

/* ---------- Construcoes ---------- */
function Walls({ near }: { near: boolean }) {
  if (near) {
    return <Box b={[-0.3, 0, 0, 14.2, 0, 3]} top={C.wallTop} front={C.wallFront} side={C.wallSide} />;
  }
  return (
    <g>
      <Box b={[-0.3, 16.3, 31, 31.3, 0, 3]} top={C.wallTop} front={C.wallFront} side={C.wallSide} />
      <Box b={[16, 16.3, 0, 31, 0, 3]} top={C.wallTop} front={C.wallFront} side={C.wallFront} />
      <Box b={[-0.3, 0, 14.2, 31, 0, 3]} top={C.wallTop} front={C.wallFront} side={C.wallSide} />
      {[17, 21, 25, 29].map((z) => (
        <Glow key={z} x={16} z={z} h={1.4} r={1.3} />
      ))}
    </g>
  );
}

function Barbecue() {
  const posts: Array<[number, number]> = [
    [9.2, 30.4],
    [4.0, 30.4],
    [9.2, 26.6],
    [4.0, 26.6],
  ];
  const slats = Array.from({ length: 14 }, (_, i) => 4.0 + i * 0.4);
  return (
    <g>
      {/* Banheiro de apoio */}
      <Box b={[1.8, 3.6, 27.2, 30.4, 0, 2.7]} top="#cfc8b8" front="#b4ad9c" side="#a09989" />
      <polygon points={frontQuad(2.3, 3.1, 27.2, 0, 2.05)} fill={C.woodDark} />
      <Sconce x={3.3} z={27.2} h={2.25} />

      <polygon points={circlePoly(6.6, 28.5, 3.4, 0.04)} fill="url(#condo-glow-ground)" />
      {/* Bancada com a churrasqueira */}
      <Box b={[4.6, 8.6, 29.3, 30.2, 0, 0.95]} top="#9b958a" front="#3d3631" side="#332d29" />
      <Box b={[5.0, 6.0, 29.4, 30.1, 0.95, 1.3]} top="#1d1b1a" front="#2a2725" side="#242221" />
      <Box b={[5.2, 5.8, 29.6, 30.0, 1.3, 2.4]} top="#3a3633" front="#4a4541" side="#403b38" />
      {/* Mesa */}
      <Box b={[5.4, 7.8, 27.6, 28.5, 0.7, 0.78]} top={C.wood} front={C.woodDark} />

      {/* Pergolado: pilares, vigas e ripas */}
      {posts.map(([x, z]) => (
        <Seg key={`${x}-${z}`} a={[x, z, 0]} b={[x, z, 2.7]} stroke="#2a221b" width={2.6} />
      ))}
      <Seg a={[4.0, 30.4, 2.7]} b={[9.2, 30.4, 2.7]} stroke="#4a3a2c" width={3} />
      {slats.map((x) => (
        <Seg key={x} a={[x, 26.6, 2.78]} b={[x, 30.4, 2.78]} stroke="#6e553d" width={2} />
      ))}
      <Seg a={[4.0, 26.6, 2.7]} b={[9.2, 26.6, 2.7]} stroke="#4a3a2c" width={3} />
      <Seg a={[4.0, 26.6, 2.55]} b={[9.2, 26.6, 2.55]} stroke={C.lamp} width={1.6} dash="1 6" />
    </g>
  );
}

function SideBlock() {
  const { x0, x1, z0, z1, balconyX0, slots } = SIDE_BLOCK;
  const d = (z1 - z0) / slots;
  const cells = Array.from({ length: slots }, (_, i) => z0 + d * i);
  const ribs = Array.from({ length: Math.floor((z1 - z0) / 0.5) }, (_, i) => z0 + 0.25 + i * 0.5);
  return (
    <g>
      <Box b={[x0, x1, z0, z1, 0, BLOCK_H]} top={C.roof} front={C.body} side={C.bodySide} />
      {ribs.map((z) => (
        <Seg key={z} a={[x0, z, BLOCK_H]} b={[x1, z, BLOCK_H]} stroke={C.roofRib} width={0.8} />
      ))}
      {cells.slice(1).map((c) => (
        <Seg key={c} a={[x0, c, BLOCK_H]} b={[x1, c, BLOCK_H]} stroke={C.roofSeam} width={1.6} />
      ))}
      <Seg a={[x0, z0, BLOCK_H]} b={[x0, z1, BLOCK_H]} stroke={C.roofEdge} width={1.2} />

      {/* Fachada para o jardim: portas de vidro iluminadas */}
      <polygon points={sideQuad(x0, z0, z1, FLOOR_H, FLOOR_H + 0.2)} fill={C.band} />
      {[0, 1].flatMap((floor) =>
        cells.map((c) => {
          const h0 = floor * FLOOR_H + 0.25;
          return (
            <g key={`${floor}-${c}`}>
              <polygon points={sideQuad(x0, c + 0.45, c + 2.45, h0, h0 + 2.25)} fill="url(#condo-glass)" stroke={C.frame} strokeWidth={0.8} />
              <Seg a={[x0, c + 1.12, h0]} b={[x0, c + 1.12, h0 + 2.25]} stroke={C.frame} width={0.8} />
              <Seg a={[x0, c + 1.78, h0]} b={[x0, c + 1.78, h0 + 2.25]} stroke={C.frame} width={0.8} />
              <polygon points={sideQuad(x0, c + 2.7, c + 3.1, h0 + 1.0, h0 + 2.1)} fill="url(#condo-glass)" stroke={C.frame} strokeWidth={0.6} opacity={0.85} />
              <Sconce x={x0} z={c + 0.2} h={floor * FLOOR_H + 2.3} />
            </g>
          );
        }),
      )}
      {cells.slice(1).map((c) => (
        <Seg key={c} a={[x0, c, 0]} b={[x0, c, BLOCK_H]} stroke="rgba(0,0,0,0.55)" width={1} />
      ))}

      {/* Deck do terreo e varanda de cima */}
      <Box b={[balconyX0, x0, z0, z1, 0, 0.15]} top={C.deckTop} front={C.deckFront} side={C.deckFront} />
      {cells.map((c) => (
        <Plant key={c} x={9.3} z={c + 3.0} h={0.15} />
      ))}
      <Box b={[balconyX0, x0, z0, z1, FLOOR_H, FLOOR_H + 0.18]} top={C.slabTop} front={C.slabFront} side={C.slabFront} />
      {cells.map((c) => (
        <Plant key={c} x={9.3} z={c + 3.0} h={FLOOR_H + 0.18} size={0.4} />
      ))}
      {cells.slice(1).map((c) => (
        <polygon key={c} points={frontQuad(balconyX0, x0, c, FLOOR_H + 0.18, FLOOR_H + 1.15)} fill="#2a2a27" />
      ))}
      <polygon points={frontQuad(balconyX0, x0, z0, FLOOR_H + 0.18, FLOOR_H + 1.15)} fill={C.railGlass} stroke={C.rail} strokeWidth={0.8} />
      <polygon points={sideQuad(balconyX0, z0, z1, FLOOR_H + 0.18, FLOOR_H + 1.15)} fill={C.railGlass} />
      <Seg a={[balconyX0, z0, FLOOR_H + 1.15]} b={[balconyX0, z1, FLOOR_H + 1.15]} stroke={C.rail} width={1.6} />
      {Array.from({ length: 10 }, (_, i) => z0 + (i * (z1 - z0)) / 9).map((z) => (
        <Seg key={z} a={[balconyX0, z, FLOOR_H + 0.18]} b={[balconyX0, z, FLOOR_H + 1.15]} stroke={C.rail} width={0.9} />
      ))}
    </g>
  );
}

function Garden() {
  return (
    <g>
      <Tree x={1.9} z={22.2} r={2.4} trunk={2.6} lush />
      {/* Banco do fundo, espreguicadeiras e a lareira */}
      <Box b={[3.6, 5.6, 21.9, 22.4, 0, 0.42]} top={C.cushion} front={C.wood} side={C.woodDark} />
      <Box b={[6.3, 7.0, 18.7, 20.6, 0, 0.32]} top={C.cushion} front={C.wood} side={C.woodDark} />
      <Box b={[6.3, 7.0, 20.1, 20.6, 0.32, 0.7]} top={C.cushion} front={C.cushion} side="#bfb39b" />
      <Box b={[3.9, 5.3, 18.9, 20.3, 0, 0.32]} top="#77726a" front="#5e5a53" side="#55514b" />
      <polygon points={circlePoly(4.6, 19.6, 0.42, 0.33)} fill="#2a160c" />
      <Glow x={4.6} z={19.6} h={0.5} r={0.9} fill="url(#condo-flame)" />
      <Box b={[2.2, 2.9, 18.7, 20.6, 0, 0.32]} top={C.cushion} front={C.wood} side={C.woodDark} />
      <Box b={[2.2, 2.9, 20.1, 20.6, 0.32, 0.7]} top={C.cushion} front={C.cushion} side="#bfb39b" />
      <Plant x={8.4} z={15.0} size={0.5} />
      <Plant x={0.6} z={25.6} size={0.5} />
    </g>
  );
}

function Stair() {
  const n = 14;
  const zStart = 7.1;
  const zEnd = 13.8;
  const step = (zEnd - zStart) / n;
  const rise = FLOOR_H / n;
  const steps = Array.from({ length: n }, (_, i) => n - 1 - i);
  return (
    <g>
      <Box b={[13.5, 15.6, zEnd, 15.0, FLOOR_H - 0.2, FLOOR_H]} top={C.stairTop} front={C.stairFront} side={C.stairSide} />
      <Seg a={[15.5, 14.9, 0]} b={[15.5, 14.9, FLOOR_H - 0.2]} stroke="#1c1a17" width={2} />
      {steps.map((i) => {
        const za = zStart + i * step;
        const h = (i + 1) * rise;
        return (
          <g key={i}>
            <Box b={[13.8, 15.6, za, za + step, 0, h]} top={C.stairTop} front={C.stairFront} side={C.stairSide} edge="rgba(0,0,0,0.45)" />
            <Seg a={[13.85, za, h - 0.03]} b={[15.55, za, h - 0.03]} stroke={C.lamp} width={0.9} opacity={0.9} />
          </g>
        );
      })}
      <Glow x={14.7} z={10.5} h={1.4} r={2.6} />
      <Seg a={[13.8, zStart, 1.0]} b={[13.8, zEnd, FLOOR_H + 1.0]} stroke={C.rail} width={1.6} />
      <Seg a={[13.8, zEnd, FLOOR_H + 1.0]} b={[13.5, zEnd, FLOOR_H + 1.0]} stroke={C.rail} width={1.6} />
    </g>
  );
}

function FrontBlock() {
  const { x0, x1, z0, z1, balconyZ0, slots } = FRONT_BLOCK;
  const w = (x1 - x0) / slots;
  const cells = Array.from({ length: slots }, (_, i) => x0 + w * i);
  const ribs = Array.from({ length: Math.floor((x1 - x0) / 0.5) }, (_, i) => x0 + 0.25 + i * 0.5);
  return (
    <g>
      <Box b={[x0, x1, z0, z1, 0, BLOCK_H]} top={C.roof} front={C.body} side={C.bodySide} />
      {ribs.map((x) => (
        <Seg key={x} a={[x, z0, BLOCK_H]} b={[x, z1, BLOCK_H]} stroke={C.roofRib} width={0.8} />
      ))}
      {cells.slice(1).map((x) => (
        <Seg key={x} a={[x, z0, BLOCK_H]} b={[x, z1, BLOCK_H]} stroke={C.roofSeam} width={1.6} />
      ))}
      <Seg a={[x0, z0, BLOCK_H]} b={[x1, z0, BLOCK_H]} stroke={C.roofEdge} width={1.2} />

      {/* Fachada para a rua */}
      <polygon points={frontQuad(x0, x1, z0, FLOOR_H, FLOOR_H + 0.2)} fill={C.band} />
      {[0, 1].flatMap((floor) =>
        cells.map((a) => {
          const h0 = floor * FLOOR_H + 0.25;
          return (
            <g key={`${floor}-${a}`}>
              <polygon points={frontQuad(a + 0.4, a + 2.3, z0, h0, h0 + 2.25)} fill="url(#condo-glass)" stroke={C.frame} strokeWidth={0.8} />
              <Seg a={[a + 1.03, z0, h0]} b={[a + 1.03, z0, h0 + 2.25]} stroke={C.frame} width={0.8} />
              <Seg a={[a + 1.67, z0, h0]} b={[a + 1.67, z0, h0 + 2.25]} stroke={C.frame} width={0.8} />
              <polygon points={frontQuad(a + 2.5, a + 2.8, z0, h0 + 1.0, h0 + 2.1)} fill="url(#condo-glass)" stroke={C.frame} strokeWidth={0.6} opacity={0.85} />
              <Sconce x={a + 0.18} z={z0} h={floor * FLOOR_H + 2.3} />
            </g>
          );
        }),
      )}
      {cells.slice(1).map((x) => (
        <Seg key={x} a={[x, z0, 0]} b={[x, z0, BLOCK_H]} stroke="rgba(0,0,0,0.55)" width={1} />
      ))}

      {/* Deck do terreo e varanda de cima */}
      <Box b={[x0, x1, balconyZ0, z0, 0, 0.15]} top={C.deckTop} front={C.deckFront} side={C.deckFront} />
      {cells.map((a) => (
        <Plant key={a} x={a + 2.7} z={7.35} h={0.15} />
      ))}
      <Box b={[x0, x1, balconyZ0, z0, FLOOR_H, FLOOR_H + 0.18]} top={C.slabTop} front={C.slabFront} side={C.slabFront} />
      {cells.map((a) => (
        <Plant key={a} x={a + 2.65} z={7.35} h={FLOOR_H + 0.18} size={0.4} />
      ))}
      {cells.slice(1).map((x) => (
        <polygon key={x} points={sideQuad(x, balconyZ0, z0, FLOOR_H + 0.18, FLOOR_H + 1.15)} fill="#2a2a27" />
      ))}
      <polygon points={sideQuad(x0, balconyZ0, z0, FLOOR_H + 0.18, FLOOR_H + 1.15)} fill={C.railGlass} stroke={C.rail} strokeWidth={0.8} />
      <polygon points={frontQuad(x0, x1, balconyZ0, FLOOR_H + 0.18, FLOOR_H + 1.15)} fill={C.railGlass} />
      <Seg a={[x0, balconyZ0, FLOOR_H + 1.15]} b={[x1, balconyZ0, FLOOR_H + 1.15]} stroke={C.rail} width={1.6} />
      {Array.from({ length: 9 }, (_, i) => x0 + (i * (x1 - x0)) / 8).map((x) => (
        <Seg key={x} a={[x, balconyZ0, FLOOR_H + 0.18]} b={[x, balconyZ0, FLOOR_H + 1.15]} stroke={C.rail} width={0.9} />
      ))}
    </g>
  );
}

type Paint = { top: string; front: string; side: string; roof: string };

const PAINTS: Record<"black" | "gray" | "white", Paint> = {
  black: { top: "#202226", front: "#141517", side: "#18191c", roof: "#26292d" },
  gray: { top: "#7c8185", front: "#5b5f63", side: "#686c70", roof: "#868b8f" },
  white: { top: "#e7e6e2", front: "#bcbbb6", side: "#cfcec9", roof: "#f0efeb" },
};

/** Carro estacionado de re: a traseira (com as lanternas) fica para a rua. */
function Car({ x, paint }: { x: number; paint: Paint }) {
  const z0 = 1.5;
  const z1 = 5.9;
  const wheels: Array<[number, number]> = [
    [x - 0.9, z1 - 0.9],
    [x - 0.9, z0 + 0.9],
  ];
  return (
    <g>
      <polygon points={flat(x - 1.05, x + 1.05, z0 - 0.15, z1 + 0.1, 0.02)} fill="rgba(0,0,0,0.45)" />
      {/* Rodas antes da carroceria: so a parte de baixo aparece */}
      {wheels.map(([wx, wz]) => {
        const [cx, cy] = project(wx + 0.08, wz, 0.3);
        return <circle key={wz} cx={cx} cy={cy} r={metersToPx(0.3, wx, wz)} fill="#0b0b0c" />;
      })}
      <Box b={[x - 0.9, x + 0.9, z0, z1, 0.25, 0.95]} top={paint.top} front={paint.front} side={paint.side} edge="rgba(0,0,0,0.5)" />
      <Box b={[x - 0.78, x + 0.78, z0 + 1.0, z1 - 1.3, 0.95, 1.45]} top={paint.roof} front="#1b2530" side="#1f2a35" edge="rgba(0,0,0,0.5)" />
      <polygon points={frontQuad(x - 0.85, x - 0.5, z0, 0.66, 0.82)} fill="#ff4a3d" />
      <polygon points={frontQuad(x + 0.5, x + 0.85, z0, 0.66, 0.82)} fill="#ff4a3d" />
      <polygon points={frontQuad(x - 0.25, x + 0.25, z0, 0.38, 0.52)} fill="#e6e2d6" />
      <Glow x={x - 0.68} z={z0} h={0.74} r={0.55} fill="url(#condo-red)" />
      <Glow x={x + 0.68} z={z0} h={0.74} r={0.55} fill="url(#condo-red)" />
    </g>
  );
}

function Parking() {
  return (
    <g>
      <Car x={13.7} paint={PAINTS.black} />
      {[5.5, 3.5, 1.9].map((z) => (
        <Shrub key={`c-${z}`} x={11.8} z={z} />
      ))}
      <Car x={9.9} paint={PAINTS.white} />
      {[5.5, 3.5, 1.9].map((z) => (
        <Shrub key={`b-${z}`} x={8.0} z={z} />
      ))}
      <Car x={6.1} paint={PAINTS.gray} />
      {[5.5, 3.5, 1.9].map((z) => (
        <Shrub key={`a-${z}`} x={4.2} z={z} />
      ))}
      <Car x={2.2} paint={PAINTS.black} />
    </g>
  );
}

function FrontWall() {
  const slats: number[] = [];
  for (let x = 4.86; x + 0.13 < 12.4; x += 0.25) slats.push(x);
  const wall = { top: C.wallTop, front: C.wallFront, side: C.wallSide };
  const pillar = { top: "#e2dccf", front: "#cdc6b6", side: "#b3ac9c" };
  return (
    <g>
      <Box b={[12.8, 16.3, -0.3, 0, 0, 2.2]} {...wall} />
      <Box b={[12.4, 12.8, -0.4, 0.1, 0, 2.5]} {...pillar} />
      {/* Portao de ripas: os carros aparecem pelas frestas */}
      <polygon points={frontQuad(4.8, 12.4, -0.15, 1.88, 1.98)} fill={C.gate} />
      <polygon points={frontQuad(4.8, 12.4, -0.15, 0.04, 0.14)} fill={C.gate} />
      {slats.map((x) => (
        <polygon key={x} points={frontQuad(x, x + 0.13, -0.15, 0.04, 1.98)} fill={C.gate} />
      ))}
      <Box b={[4.4, 4.8, -0.4, 0.1, 0, 2.5]} {...pillar} />
      <Box b={[-0.3, 4.4, -0.3, 0, 0, 2.2]} {...wall} />

      {/* Placa BOXLIVING */}
      <polygon points={frontQuad(0.35, 4.05, -0.3, 0.45, 1.95)} fill={C.sign} stroke="#18130f" strokeWidth={0.6} />
      <g transform={planeMatrix(2.2, -0.31, 1.2, "x")} fill={C.signText} style={{ pointerEvents: "none" }}>
        <rect x={-74} y={-36} width={18} height={18} fill="none" stroke={C.signText} strokeWidth={2.2} />
        <path d="M-74 -27 L-65 -36 L-56 -27" fill="none" stroke={C.signText} strokeWidth={2.2} />
        <text x={8} y={-14} textAnchor="middle" fontSize={26} fontWeight={700} letterSpacing={2}>
          BOXLIVING
        </text>
        <text x={0} y={20} textAnchor="middle" fontSize={11} letterSpacing={0.6}>
          seu novo jeito de morar
        </text>
      </g>

      {/* Luzes dos pilares e do muro */}
      {[4.6, 12.6].map((x) => (
        <g key={x}>
          <polygon points={frontQuad(x - 0.12, x + 0.12, -0.41, 2.15, 2.35)} fill={C.lamp} />
          <Glow x={x} z={-0.4} h={2.25} r={1.6} />
        </g>
      ))}
      {[1.0, 3.4, 13.8, 15.4].map((x) => (
        <polygon key={x} points={circlePoly(x, -0.9, 0.9, 0.04)} fill="url(#condo-glow-ground)" />
      ))}
    </g>
  );
}

/* ---------- Rotulos ---------- */
interface LabelProps {
  at: Pt;
  lines: string[];
  anchor?: "start" | "middle" | "end";
  size?: number;
}

function Label({ at: [x, y], lines, anchor = "middle", size = 13 }: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={C.label}
      stroke={C.labelStroke}
      strokeWidth={3.5}
      strokeLinejoin="round"
      paintOrder="stroke"
      style={{ pointerEvents: "none" }}
    >
      {lines.map((line, i) => (
        <tspan
          key={i}
          x={x}
          dy={i === 0 ? 0 : size * 1.22}
          fontSize={i === 0 ? size : size * 0.84}
          fontWeight={i === 0 ? 700 : 600}
          letterSpacing={0.4}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}

function Leader({ from: [x1, y1], to: [x2, y2], dot = true }: { from: Pt; to: Pt; dot?: boolean }) {
  return (
    <g style={{ pointerEvents: "none" }}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.labelStroke} strokeWidth={3} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.label} strokeWidth={1.2} />
      {dot && <circle cx={x2} cy={y2} r={3.5} fill={C.label} stroke={C.labelStroke} strokeWidth={1.5} />}
    </g>
  );
}

/** Cota: seta dupla entre dois pontos do chao, com o texto em cima. */
function Dimension({ a, b, text }: { a: P3; b: P3; text: string }) {
  const [x1, y1] = project(...a);
  const [x2, y2] = project(...b);
  return (
    <g style={{ pointerEvents: "none" }}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.labelStroke} strokeWidth={3.2} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.label} strokeWidth={1.3} markerStart="url(#condo-arrow)" markerEnd="url(#condo-arrow)" />
      <Label at={[(x1 + x2) / 2, Math.min(y1, y2) - 8]} lines={[text]} size={11} />
    </g>
  );
}

function Labels() {
  const { t } = useLocale();
  const lines = (copy: L10n) => t(copy).toLocaleUpperCase().split("\n");
  return (
    <g>
      <Dimension a={[0.05, 6.45, 0.1]} b={[1.45, 6.45, 0.1]} text={t(LABELS.gapLeft)} />
      <Dimension a={[13.55, 6.45, 0.1]} b={[15.95, 6.45, 0.1]} text={t(LABELS.gapRight)} />

      <Label at={project(7.5, 10.6, BLOCK_H)} lines={lines(LABELS.front)} />

      <Leader from={[640, 104]} to={project(11.6, 22.5, BLOCK_H)} />
      <Label at={[784, 34]} anchor="end" lines={lines(LABELS.side)} size={12} />

      {/* O ponto na ponta desta linha e o botao da area de lazer (AreaPin). */}
      <Leader from={[110, 66]} to={project(...BBQ_PIN)} dot={false} />
      <Label at={[16, 34]} anchor="start" lines={lines(LABELS.bbq)} size={12} />
    </g>
  );
}

/* ---------- Cena estatica (memorizada: nao redesenha no hover) ---------- */
const StaticScene = memo(function StaticScene() {
  return (
    <g>
      <defs>
        <linearGradient id="condo-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3ab" />
          <stop offset="0.55" stopColor="#f3ad5f" />
          <stop offset="1" stopColor="#c47a3c" />
        </linearGradient>
        <radialGradient id="condo-glow">
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="condo-glow-ground">
          <stop offset="0" stopColor="#ffc979" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffc979" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="condo-fire">
          <stop offset="0" stopColor="#ffb35a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ff8a3a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="condo-flame">
          <stop offset="0" stopColor="#fff1c2" stopOpacity="1" />
          <stop offset="0.4" stopColor="#ffab4a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff6a2a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="condo-red">
          <stop offset="0" stopColor="#ff5a46" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ff5a46" stopOpacity="0" />
        </radialGradient>
        <marker id="condo-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={C.label} />
        </marker>
      </defs>

      <rect x={-VIEW_W} y={-VIEW_H} width={VIEW_W * 3} height={VIEW_H * 3} fill={C.bg} />
      <Ground />
      {NEIGHBORS.map((n, i) => (
        <Neighbor key={i} {...n} />
      ))}
      {FAR_TREES.map(([x, z, r, trunk]) => (
        <Tree key={`${x}-${z}`} x={x} z={z} r={r} trunk={trunk} />
      ))}
      <Walls near={false} />
      <SideBlock />
      <Barbecue />
      <Garden />
      <Stair />
      <FrontBlock />
      <Walls near />
      {LEFT_TREES.map(([x, z, r, trunk]) => (
        <Tree key={`${x}-${z}`} x={x} z={z} r={r} trunk={trunk} />
      ))}
      <Parking />
      <FrontWall />
      {STREET_TREES.map(([x, z, r, trunk]) => (
        <Tree key={`${x}-${z}`} x={x} z={z} r={r} trunk={trunk} />
      ))}
      <Labels />
    </g>
  );
});

/* ---------- Unidades clicaveis ---------- */
export type SceneStatus = "available" | "partial" | "reserved" | "sold";

/** Cor de cada estado de venda na fachada (preenchimento e contorno). */
export const STATUS_COLOR: Record<SceneStatus, { fill: string; strong: string; swatch: string }> = {
  available: { fill: "rgba(118,212,148,0.42)", strong: "rgba(118,212,148,0.6)", swatch: "#76d494" },
  partial: { fill: "rgba(242,190,92,0.5)", strong: "rgba(242,190,92,0.64)", swatch: "#f2be5c" },
  reserved: { fill: "rgba(120,180,236,0.5)", strong: "rgba(120,180,236,0.64)", swatch: "#78b4ec" },
  sold: { fill: "rgba(12,14,12,0.62)", strong: "rgba(12,14,12,0.7)", swatch: "#6b6f6b" },
};

export interface SceneUnit {
  id: string;
  face: P3[];
  clickable: boolean;
  /** Estado de venda; sem ele a fachada fica sem cor. */
  status?: SceneStatus;
  /** Filtro "só disponíveis": unidade apagada. */
  dimmed?: boolean;
  /** Texto para leitores de tela. */
  label: string;
}

interface UnitHotspotProps {
  unit: SceneUnit;
  hovered: boolean;
  selected: boolean;
  onSelect: (_id: string) => void;
  onHover: (_id: string | null) => void;
}

function faceFill(unit: SceneUnit, hovered: boolean, selected: boolean): string {
  if (unit.dimmed && !selected) return "rgba(8,10,8,0.62)";
  if (!unit.status) {
    return selected ? "rgba(217,146,95,0.38)" : hovered && unit.clickable ? "rgba(255,214,150,0.26)" : "rgba(0,0,0,0)";
  }
  const color = STATUS_COLOR[unit.status];
  return hovered || selected ? color.strong : color.fill;
}

function UnitHotspot({ unit, hovered, selected, onSelect, onHover }: UnitHotspotProps) {
  const [cx, cy] = centroid(unit.face);
  const active = unit.clickable && (hovered || selected);
  const onKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(unit.id);
    }
  };
  return (
    <g
      role={unit.clickable ? "button" : undefined}
      tabIndex={unit.clickable ? 0 : undefined}
      aria-label={unit.label}
      aria-pressed={unit.clickable ? selected : undefined}
      onClick={unit.clickable ? () => onSelect(unit.id) : undefined}
      onKeyDown={unit.clickable ? onKeyDown : undefined}
      onMouseEnter={() => onHover(unit.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(unit.id)}
      onBlur={() => onHover(null)}
      className="outline-none"
      style={{ cursor: unit.clickable ? "pointer" : "default" }}
    >
      <polygon
        points={poly(unit.face)}
        fill={faceFill(unit, hovered, selected)}
        stroke={selected ? "#fffaf0" : hovered && unit.clickable ? "#ffd696" : "none"}
        strokeWidth={selected ? 2.5 : 2}
        strokeLinejoin="round"
        style={{ transition: "fill 200ms ease-out" }}
      />
      {active && (
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill="#fffaf0"
          stroke={C.labelStroke}
          strokeWidth={3}
          paintOrder="stroke"
          style={{ pointerEvents: "none" }}
        >
          {unit.id}
        </text>
      )}
    </g>
  );
}

/* ---------- Botao redondo da area de lazer, na ponta da linha do rotulo ---------- */
interface AreaPinProps {
  id: string;
  at: Pt;
  label: string;
  hovered: boolean;
  selected: boolean;
  onSelect: (_id: string) => void;
  onHover: (_id: string | null) => void;
}

function AreaPin({ id, at: [x, y], label, hovered, selected, onSelect, onHover }: AreaPinProps) {
  const onKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(id);
    }
  };
  const active = hovered || selected;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={selected}
      onClick={() => onSelect(id)}
      onKeyDown={onKeyDown}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
      className="outline-none"
      style={{ cursor: "pointer" }}
    >
      {/* Pulso para mostrar que e clicavel */}
      {!selected && (
        <circle cx={x} cy={y} r={9} fill="none" stroke={C.label} strokeWidth={2} className="motion-reduce:hidden" style={{ pointerEvents: "none" }}>
          <animate attributeName="r" values="9;20" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0" dur="1.8s" repeatCount="indefinite" />
        </circle>
      )}
      {/* Area de toque maior que o desenho */}
      <circle cx={x} cy={y} r={18} fill="rgba(0,0,0,0)" />
      <circle
        cx={x}
        cy={y}
        r={active ? 11 : 9}
        fill={selected ? "#e9a46f" : C.label}
        stroke={C.labelStroke}
        strokeWidth={3}
        style={{ transition: "r 150ms ease-out" }}
      />
    </g>
  );
}

interface CondoSceneProps {
  units: SceneUnit[];
  /** Texto do botao da area de lazer, para leitores de tela. */
  bbqLabel: string;
  hoveredId: string | null;
  selectedId: string | null;
  onSelect: (_id: string) => void;
  onHover: (_id: string | null) => void;
}

export function CondoScene({ units, bbqLabel, hoveredId, selectedId, onSelect, onHover }: CondoSceneProps) {
  return (
    <>
      {/* Desenho decorativo: fora da arvore de acessibilidade; so os botoes contam. */}
      <g aria-hidden="true">
        <StaticScene />
      </g>
      <AreaPin
        id={BBQ_ID}
        at={project(...BBQ_PIN)}
        label={bbqLabel}
        hovered={hoveredId === BBQ_ID}
        selected={selectedId === BBQ_ID}
        onSelect={onSelect}
        onHover={onHover}
      />
      {units.map((unit) => (
        <UnitHotspot
          key={unit.id}
          unit={unit}
          hovered={hoveredId === unit.id}
          selected={selectedId === unit.id}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </>
  );
}
