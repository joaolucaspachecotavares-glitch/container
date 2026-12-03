/**
 * Area de churrasqueira em 2D (vista de frente), desenhada em SVG.
 * Telhado de duas aguas com telha colonial, pilares de madeira, parede de
 * pedra a esquerda e muro terracota a direita. Imagem ilustrativa.
 *
 * Coordenadas em um quadro de 800 x 540.
 */

const W = 800;
const H = 540;

const P = {
  skyTop: "#7fbcf0",
  skyBottom: "#d6ebfb",
  tile: "#ead3ae",
  tileShade: "#d2b183",
  tileEdge: "#b88d5c",
  beam: "#5b331d",
  beamDark: "#40220f",
  post: "#6b3a1f",
  postLight: "#874c2a",
  postDark: "#4a2712",
  wall: "#f4f2ee",
  wallShade: "#e3e0da",
  ceiling: "#d9d5ce",
  stone: "#d8c6a7",
  stoneLine: "#bfa883",
  orange: "#d45a2c",
  orangeShade: "#b8481f",
  floor: "#ece6dc",
  floorEdge: "#d7d0c4",
  step: "#f7f4ef",
  patio: "#dfe0df",
  patioLine: "#c9cbca",
  path: "#d9a684",
  mulch: "#6a4330",
  pebble: "#f2f1ee",
  leaf: "#3f7a2e",
  leafLight: "#6aa043",
  leafDark: "#2c5a22",
  steel: "#c9cdd0",
  steelDark: "#8e9397",
  wine: "#4a1f24",
  travertine: "#e7dcc8",
  travertineLine: "#d3c4aa",
  wicker: "#4a3a30",
  wickerLight: "#6b5747",
  tv: "#151515",
  frame: "#5a3a22",
} as const;

/** Textura da casca de pinus nos canteiros (fixa, para o SSR bater com o cliente). */
const MULCH_DOTS: Array<[number, number]> = [
  [14, 476], [38, 482], [62, 474], [86, 486], [108, 478], [132, 484], [158, 486], [180, 488],
  [24, 488], [74, 490], [120, 491], [530, 482], [570, 476], [610, 472], [650, 466], [690, 460],
  [730, 456], [770, 452], [596, 480], [676, 470], [750, 462],
];

/** Fileira de telhas (meias-luas) ao longo de uma linha. */
function TileRow({ from: [x1, y1], to: [x2, y2], step = 11, r = 6 }: { from: [number, number]; to: [number, number]; step?: number; r?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const n = Math.max(1, Math.round(len / step));
  return (
    <g>
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        return (
          <ellipse
            key={i}
            cx={x1 + (x2 - x1) * t}
            cy={y1 + (y2 - y1) * t}
            rx={r}
            ry={r * 0.72}
            fill={P.tile}
            stroke={P.tileEdge}
            strokeWidth={1}
          />
        );
      })}
    </g>
  );
}

/** Cadeira de fibra sintetica, vista de frente ou de costas. */
function Chair({ x, y, w = 46, h = 86, back = true }: { x: number; y: number; w?: number; h?: number; back?: boolean }) {
  return (
    <g>
      {/* Pernas */}
      <line x1={x + 4} y1={y + h * 0.55} x2={x + 2} y2={y + h} stroke="#2a221c" strokeWidth={2.5} />
      <line x1={x + w - 4} y1={y + h * 0.55} x2={x + w - 2} y2={y + h} stroke="#2a221c" strokeWidth={2.5} />
      {/* Encosto */}
      {back && <rect x={x} y={y} width={w} height={h * 0.5} rx={4} fill="url(#bbq-wicker)" stroke="#2a221c" strokeWidth={1.5} />}
      {/* Assento */}
      <rect x={x - 2} y={y + h * 0.48} width={w + 4} height={h * 0.1} rx={2} fill={P.wicker} stroke="#2a221c" strokeWidth={1.2} />
      <rect x={x + 3} y={y + h * 0.5} width={w - 6} height={h * 0.035} fill="#9fc3d8" opacity={0.8} />
    </g>
  );
}

/** Folha longa (planta do canteiro). */
function Leaf({ x, y, angle, len, fill }: { x: number; y: number; angle: number; len: number; fill: string }) {
  return (
    <path
      d={`M0 0 Q ${len * 0.5} ${-len * 0.18} ${len} 0 Q ${len * 0.5} ${len * 0.12} 0 0 Z`}
      fill={fill}
      transform={`translate(${x} ${y}) rotate(${angle})`}
    />
  );
}

export function BarbecueIllustration({ title }: { title: string }) {
  const frames: Array<[number, number, number, number]> = [
    [311, 268, 15, 15],
    [346, 268, 15, 15],
    [328, 285, 12, 18],
    [311, 304, 15, 15],
    [346, 304, 15, 15],
  ];
  // Pedra em filete: fiadas finas, juntas curtas e desencontradas.
  const stoneRows = Array.from({ length: 45 }, (_, i) => 186 + i * 6);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
      <title>{title}</title>
      <defs>
        <linearGradient id="bbq-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.skyTop} />
          <stop offset="1" stopColor={P.skyBottom} />
        </linearGradient>
        <linearGradient id="bbq-post" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={P.postDark} />
          <stop offset="0.35" stopColor={P.postLight} />
          <stop offset="1" stopColor={P.post} />
        </linearGradient>
        <linearGradient id="bbq-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a9aeb2" />
          <stop offset="0.45" stopColor="#e6e8ea" />
          <stop offset="1" stopColor="#9da2a6" />
        </linearGradient>
        <linearGradient id="bbq-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.ceiling} />
          <stop offset="0.35" stopColor={P.wall} />
          <stop offset="1" stopColor={P.wallShade} />
        </linearGradient>
        <linearGradient id="bbq-patio" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9eaea" />
          <stop offset="1" stopColor={P.patio} />
        </linearGradient>
        <pattern id="bbq-wicker" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill={P.wicker} />
          <path d="M0 0 L5 5 M5 0 L0 5" stroke={P.wickerLight} strokeWidth={0.9} />
        </pattern>
      </defs>

      {/* Ceu */}
      <rect width={W} height={H} fill="url(#bbq-sky)" />

      {/* Coqueiro e antena atras do telhado */}
      <line x1={624} y1={88} x2={626} y2={185} stroke="#9aa2a8" strokeWidth={2} />
      <line x1={614} y1={92} x2={636} y2={90} stroke="#9aa2a8" strokeWidth={1.5} />
      <path d="M612 190 Q 616 150 606 122" stroke="#7a6a4e" strokeWidth={5} fill="none" />
      {[
        [-160, 48],
        [-130, 56],
        [-95, 50],
        [-55, 58],
        [-20, 46],
        [15, 40],
        [-200, 40],
      ].map(([a, l], i) => (
        <Leaf key={i} x={606} y={122} angle={a} len={l} fill={i % 2 ? P.leaf : P.leafLight} />
      ))}

      {/* Casa vizinha a direita, com muro terracota */}
      <rect x={668} y={226} width={132} height={70} fill="#e8dcc8" />
      <polygon points="660,224 800,236 800,246 668,236" fill={P.tileShade} />
      <TileRow from={[662, 228]} to={[800, 240]} step={10} r={5} />
      <rect x={700} y={258} width={30} height={30} fill="#e2ebf1" stroke="#c8bba5" strokeWidth={2} />
      <rect x={680} y={292} width={120} height={124} fill={P.orange} />
      <rect x={680} y={292} width={120} height={6} fill={P.orangeShade} />
      <rect x={792} y={292} width={8} height={124} fill={P.orangeShade} />

      {/* Parede de pedra a esquerda */}
      <rect x={0} y={182} width={146} height={272} fill={P.stone} />
      {stoneRows.map((y, i) => (
        <g key={y}>
          <line x1={0} y1={y} x2={146} y2={y} stroke={P.stoneLine} strokeWidth={0.8} />
          {i % 2 === 0 && <rect x={(i * 37) % 120} y={y + 1} width={26} height={4} fill="#e6d7bc" opacity={0.7} />}
          {Array.from({ length: 4 }, (_, j) => {
            const x = ((j * 41 + i * 17) % 140) + 3;
            return <line key={j} x1={x} y1={y} x2={x} y2={y + 6} stroke={P.stoneLine} strokeWidth={0.7} />;
          })}
        </g>
      ))}
      <rect x={136} y={182} width={10} height={272} fill="#000" opacity={0.08} />
      {/* Janela com moldura de madeira */}
      <rect x={24} y={237} width={60} height={58} fill="#9a5a2c" />
      <rect x={31} y={244} width={46} height={44} fill="#7b4320" />
      <rect x={34} y={247} width={40} height={38} fill="#b9c8cf" />
      <rect x={34} y={247} width={40} height={14} fill="#d4dde1" />

      {/* Interior coberto */}
      <rect x={146} y={176} width={534} height={252} fill="url(#bbq-inside)" />
      {/* Sombra do telhado no fundo */}
      <polygon points="146,176 360,138 680,196 680,214 360,160 146,198" fill="#000" opacity={0.08} />

      {/* Bancada baixa a esquerda */}
      <rect x={146} y={362} width={136} height={60} fill="#fbfbfa" stroke="#e2e0dc" />
      <rect x={146} y={358} width={136} height={6} fill="#6e5a48" />
      <line x1={214} y1={364} x2={214} y2={422} stroke="#e2e0dc" />

      {/* TV */}
      <rect x={174} y={279} width={88} height={64} rx={2} fill={P.tv} />
      <rect x={178} y={283} width={80} height={56} fill="#1f2326" />

      {/* Quadros */}
      {frames.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={P.frame} />
          <rect x={x + 2.5} y={y + 2.5} width={w - 5} height={h - 5} fill="#efe6d4" />
        </g>
      ))}
      <ellipse cx={378} cy={296} rx={5} ry={7} fill="#c9a77a" stroke="#8a6b48" />

      {/* Coifa e chamine */}
      <rect x={431} y={206} width={16} height={76} fill="url(#bbq-steel)" />
      <polygon points="425,280 453,280 468,306 410,306" fill="url(#bbq-steel)" stroke={P.steelDark} strokeWidth={0.8} />
      {/* Churrasqueira */}
      <rect x={402} y={306} width={54} height={42} fill="#e9e6e1" stroke="#cfcac2" />
      <rect x={408} y={312} width={42} height={26} fill="#3b3836" />
      {[414, 422, 430, 438, 446].map((x) => (
        <line key={x} x1={x} y1={316} x2={x} y2={336} stroke="#8e8984" strokeWidth={1} />
      ))}

      {/* Armarios altos cor vinho */}
      <rect x={454} y={270} width={144} height={26} fill={P.wine} />
      <line x1={502} y1={270} x2={502} y2={296} stroke="#2c1114" />
      <line x1={550} y1={270} x2={550} y2={296} stroke="#2c1114" />
      {/* Prateleira e pequenos eletros */}
      <rect x={454} y={312} width={144} height={3} fill="#bdb6ab" />
      <rect x={530} y={326} width={14} height={20} fill="#2c2c2c" />
      <rect x={560} y={330} width={10} height={16} fill="#e5e5e5" stroke="#bbb" />

      {/* Bancada de travertino */}
      <rect x={388} y={346} width={148} height={8} fill="#f1ebe0" />
      <rect x={392} y={354} width={140} height={68} fill={P.travertine} />
      {[364, 378, 392, 406].map((y) => (
        <line key={y} x1={392} y1={y} x2={532} y2={y + 2} stroke={P.travertineLine} strokeWidth={1} />
      ))}
      {/* Gabinete branco a direita */}
      <rect x={532} y={348} width={66} height={64} fill="#fafaf9" stroke="#dcdad6" />
      <rect x={558} y={372} width={28} height={30} fill="url(#bbq-steel)" />
      <line x1={536} y1={364} x2={594} y2={364} stroke="#dcdad6" />

      {/* Geladeira de inox com o desenho do copo */}
      <rect x={598} y={274} width={48} height={138} rx={3} fill="url(#bbq-steel)" stroke={P.steelDark} />
      <rect x={598} y={398} width={48} height={14} fill="#1a1a1a" />
      <path d="M612 296 L632 296 L628 354 L616 354 Z" fill="none" stroke="#1a1a1a" strokeWidth={1.6} />
      <path d="M614 316 Q 622 320 630 316" fill="none" stroke="#1a1a1a" strokeWidth={1.2} />
      <line x1={641} y1={300} x2={641} y2={330} stroke="#6f7478" strokeWidth={2} />

      {/* Piso elevado e degraus */}
      <polygon points="146,422 680,412 690,430 146,442" fill={P.floor} />
      <polygon points="120,442 690,430 692,452 120,466" fill={P.step} stroke={P.floorEdge} />
      <polygon points="208,466 500,460 504,478 206,486" fill={P.step} stroke={P.floorEdge} />

      {/* Mesa redonda com cadeiras */}
      <Chair x={282} y={332} w={38} h={64} />
      <Chair x={358} y={332} w={38} h={64} />
      <ellipse cx={335} cy={362} rx={66} ry={7} fill="#2a2320" />
      <rect x={329} y={366} width={12} height={62} fill="#2a2320" />
      <ellipse cx={335} cy={430} rx={30} ry={5} fill="#2a2320" />
      <ellipse cx={336} cy={352} rx={16} ry={6} fill="#f4f2ef" />
      <Chair x={234} y={352} w={42} h={84} />
      <Chair x={400} y={352} w={40} h={84} />
      <Chair x={276} y={374} w={50} h={78} />
      <Chair x={350} y={374} w={50} h={78} />

      {/* Telhado: ripas e vigas por baixo */}
      <polygon points="146,198 360,152 680,214 680,226 360,166 146,212" fill={P.beamDark} opacity={0.9} />
      <polygon points="66,192 360,132 734,222 734,238 360,150 66,208" fill={P.beam} />
      {/* Pendural no meio */}
      <rect x={353} y={150} width={14} height={34} fill={P.beam} />
      <rect x={352} y={184} width={16} height={14} fill="#f3f3f3" stroke="#d3d3d3" />
      {/* Telhas */}
      <polygon points="50,184 360,118 742,214 736,226 360,134 58,198" fill={P.tile} />
      <polygon points="56,196 360,132 736,224 734,230 360,140 60,202" fill={P.tileShade} />
      <TileRow from={[52, 188]} to={[352, 124]} />
      <TileRow from={[368, 124]} to={[740, 218]} />
      <circle cx={360} cy={120} r={11} fill={P.tile} stroke={P.tileEdge} strokeWidth={1.5} />
      <circle cx={360} cy={120} r={5} fill="#f6ead2" />

      {/* Pilares de madeira com caixas de som */}
      <rect x={652} y={222} width={28} height={198} fill="url(#bbq-post)" />
      <rect x={480} y={200} width={38} height={258} fill="url(#bbq-post)" />
      <rect x={188} y={196} width={42} height={272} fill="url(#bbq-post)" />
      <rect x={206} y={198} width={38} height={28} rx={2} fill="#3a3a3a" />
      <rect x={210} y={202} width={30} height={20} fill="#555" />
      <rect x={469} y={204} width={34} height={26} rx={2} fill="#3a3a3a" />
      <rect x={473} y={208} width={26} height={18} fill="#555" />

      {/* Patio e caminho */}
      <polygon points="0,470 800,446 800,540 0,540" fill="url(#bbq-patio)" />
      <polygon points="290,486 470,482 600,540 250,540" fill={P.path} opacity={0.55} />
      <line x1={0} y1={505} x2={800} y2={488} stroke={P.patioLine} strokeWidth={1} />

      {/* Canteiros com casca de pinus e seixos */}
      <path d="M0 468 L120 466 L206 487 Q 120 496 0 494 Z" fill={P.mulch} />
      <path d="M504 479 L692 452 L800 446 L800 462 Q 640 482 504 486 Z" fill={P.mulch} />
      {MULCH_DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.6} fill="#8a5a40" />
      ))}
      <polygon points="684,416 770,412 770,426 680,430" fill={P.pebble} stroke="#d8d6d0" />

      {/* Arbustos */}
      <ellipse cx={720} cy={398} rx={46} ry={34} fill={P.leafDark} />
      <ellipse cx={708} cy={388} rx={30} ry={22} fill={P.leaf} />
      <ellipse cx={62} cy={444} rx={22} ry={18} fill={P.leaf} />
      <ellipse cx={108} cy={448} rx={18} ry={14} fill={P.leafLight} />

      {/* Plantas na frente, a direita */}
      {[
        [-150, 90, P.leaf],
        [-125, 110, P.leafLight],
        [-100, 95, P.leafDark],
        [-75, 105, P.leaf],
        [-55, 80, P.leafLight],
        [-170, 70, P.leafDark],
      ].map(([a, l, fill], i) => (
        <Leaf key={i} x={790} y={540} angle={a as number} len={l as number} fill={fill as string} />
      ))}
      {/* Luminaria de jardim */}
      <rect x={756} y={512} width={14} height={20} fill="#d9dcde" stroke="#9da2a6" />

      {/* Cadeira de aluminio do patio, a esquerda */}
      <g stroke="#8c8f91" strokeWidth={3} fill="none">
        <path d="M0 418 L36 436 L40 540" />
        <path d="M0 480 L44 480" />
        <path d="M12 486 L6 540" />
      </g>
      <rect x={0} y={420} width={34} height={58} fill="#6f7375" opacity={0.35} />

      {/* Galhos da arvore no canto */}
      {[
        [-20, 70],
        [10, 80],
        [35, 60],
        [60, 55],
        [-45, 60],
      ].map(([a, l], i) => (
        <Leaf key={i} x={0} y={30 + i * 14} angle={a} len={l} fill={i % 2 ? P.leafLight : P.leaf} />
      ))}
    </svg>
  );
}
