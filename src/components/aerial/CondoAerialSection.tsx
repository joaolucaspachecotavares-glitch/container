"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { condoUnits, type CondoUnit } from "@/data/aerial-map";
import type { Inventory, InventoryUnit } from "@/data/inventory";
import { getStudio, type Studio } from "@/data/studios";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { unitOffer, type OfferStatus } from "@/lib/sales/offer";
import { OFFER_STATUS_LABEL, priceLine } from "@/lib/sales/present";
import { BarbecueIllustration } from "./BarbecueIllustration";
import { CondoScene, STATUS_COLOR, type SceneUnit } from "./CondoScene";
import { UnitPanel } from "./UnitPanel";
import {
  BBQ_FOCUS,
  BBQ_ID,
  VIEW_H,
  VIEW_W,
  centroid,
  project,
  unitFace,
  type P3,
  type Pt,
} from "./condoGeometry";

/* ---------- Zoom e arrastar ---------- */
const MIN_K = 1;
const MAX_K = 4;
const FOCUS_K = 2.4;

interface View {
  k: number;
  x: number;
  y: number;
}

const INITIAL_VIEW: View = { k: 1, x: 0, y: 0 };

/** Impede o mapa de sair da tela. */
function clampView(v: View): View {
  const k = Math.min(MAX_K, Math.max(MIN_K, v.k));
  const minX = VIEW_W - VIEW_W * k;
  const minY = VIEW_H - VIEW_H * k;
  return {
    k,
    x: Math.min(0, Math.max(minX, v.x)),
    y: Math.min(0, Math.max(minY, v.y)),
  };
}

/** Aproxima ou afasta mantendo fixo o ponto (px, py) do mapa. */
function zoomAt(v: View, factor: number, px: number, py: number): View {
  const k = Math.min(MAX_K, Math.max(MIN_K, v.k * factor));
  const ratio = k / v.k;
  return clampView({ k, x: px - (px - v.x) * ratio, y: py - (py - v.y) * ratio });
}

/** Vista que centraliza um ponto do mapa, com zoom. */
function focusView([cx, cy]: Pt): View {
  return clampView({
    k: FOCUS_K,
    x: VIEW_W / 2 - cx * FOCUS_K,
    y: VIEW_H / 2 - cy * FOCUS_K,
  });
}

const COPY = {
  eyebrow: { pt: "Visão aérea", es: "Vista aérea", en: "Aerial view" },
  title: {
    pt: "Escolha um studio no condomínio",
    es: "Elige un studio en el condominio",
    en: "Pick a studio in the condominium",
  },
  mapLabel: {
    pt: "Vista aérea do condomínio Box Living. Arraste para mover e use a roda do mouse para aproximar.",
    es: "Vista aérea del condominio Box Living. Arrastra para mover y usa la rueda del mouse para acercar.",
    en: "Aerial view of the Box Living condominium. Drag to move and use the mouse wheel to zoom.",
  },
  hint: {
    pt: "Arraste para mover, use a roda do mouse ou os botões para aproximar. Clique na fachada de um studio para ver a planta, ou no ponto da churrasqueira para ver a área de lazer.",
    es: "Arrastra para mover, usa la rueda del mouse o los botones para acercar. Haz clic en la fachada de un studio para ver la planta, o en el punto de la parrilla para ver el área de ocio.",
    en: "Drag to move, use the mouse wheel or the buttons to zoom. Click a studio's facade to see its floor plan, or the barbecue dot to see the leisure area.",
  },
  panelHint: {
    pt: "São 16 studios em dois blocos: 8 de frente para a rua e 8 de lado, com varandas para o jardim. Clique em um deles no mapa para ver a planta e o vídeo da unidade.",
    es: "Son 16 studios en dos bloques: 8 frente a la calle y 8 laterales, con balcones hacia el jardín. Haz clic en uno del mapa para ver la planta y el video de la unidad.",
    en: "There are 16 studios in two blocks: 8 facing the street and 8 on the side, with balconies facing the garden. Click one on the map to see its floor plan and video.",
  },
  unit: { pt: "Unidade", es: "Unidad", en: "Unit" },
  ground: { pt: "Térreo", es: "Planta baja", en: "Ground floor" },
  upper: { pt: "Superior", es: "Planta alta", en: "Upper floor" },
  frontBlock: { pt: "Bloco da frente", es: "Bloque del frente", en: "Front block" },
  sideBlock: { pt: "Bloco lateral", es: "Bloque lateral", en: "Side block" },
  soon: { pt: "Em breve", es: "Próximamente", en: "Coming soon" },
  plan: { pt: "Planta", es: "Planta", en: "Floor plan" },
  video: { pt: "Vídeo", es: "Video", en: "Video" },
  videoSoon: { pt: "Vídeo em breve", es: "Video próximamente", en: "Video coming soon" },
  details: { pt: "Ver detalhes do studio", es: "Ver detalles del studio", en: "See studio details" },
  close: { pt: "Fechar", es: "Cerrar", en: "Close" },
  area: { pt: "Área", es: "Área", en: "Area" },
  price: { pt: "Aluguel", es: "Alquiler", en: "Rent" },
  zoomIn: { pt: "Aproximar", es: "Acercar", en: "Zoom in" },
  zoomOut: { pt: "Afastar", es: "Alejar", en: "Zoom out" },
  reset: { pt: "Centralizar", es: "Centrar", en: "Reset view" },
  leisure: { pt: "Área de lazer", es: "Área de ocio", en: "Leisure area" },
  bbq: { pt: "Churrasqueira", es: "Parrilla", en: "Barbecue" },
  bbqPin: {
    pt: "Área de lazer: churrasqueira. Clique para aproximar.",
    es: "Área de ocio: parrilla. Haz clic para acercar.",
    en: "Leisure area: barbecue. Click to zoom in.",
  },
  bbqText: {
    pt: "Espaço coberto de uso comum dos moradores, com churrasqueira, bancada, geladeira e mesa para receber os amigos.",
    es: "Espacio cubierto de uso común de los residentes, con parrilla, encimera, heladera y mesa para recibir a los amigos.",
    en: "A covered space shared by the residents, with a barbecue grill, counter, fridge and a table to host friends.",
  },
  illustrative: { pt: "Imagem ilustrativa.", es: "Imagen ilustrativa.", en: "Illustrative image." },
  product: { pt: "Studio 20 m²", es: "Studio 20 m²", en: "20 m² Studio" },
  legend: { pt: "Legenda do mapa", es: "Leyenda del mapa", en: "Map legend" },
  onlyAvailable: { pt: "Mostrar só disponíveis", es: "Mostrar solo disponibles", en: "Show available only" },
} satisfies Record<string, L10n>;

const LEGEND_ORDER: OfferStatus[] = ["available", "partial", "reserved", "sold"];

interface ResolvedUnit extends CondoUnit {
  studio?: Studio;
  face: P3[];
}

// Unidades sem studio cadastrado ficam como "Em breve" e nao abrem.
const UNITS: ResolvedUnit[] = condoUnits.map((unit) => ({
  ...unit,
  studio: unit.studioId ? getStudio(unit.studioId) : undefined,
  face: unitFace(unit),
}));

/** Posicao de um ponto do mapa na tela, em % da area do mapa (para o cartao do hover). */
function screenPercent([cx, cy]: Pt, view: View): { left: number; top: number } {
  return {
    left: ((cx * view.k + view.x) / VIEW_W) * 100,
    top: ((cy * view.k + view.y) / VIEW_H) * 100,
  };
}

export function CondoAerialSection({ inventory }: { inventory: Inventory }) {
  const { t, locale } = useLocale();
  const panelRef = useRef<HTMLDivElement>(null);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const saleOf = (id: string): InventoryUnit | undefined => inventory.units.find((u) => u.code === id);
  const mapRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; y: number; view: View } | null>(null);
  const movedRef = useRef(false);

  const [view, setView] = useState<View>(INITIAL_VIEW);
  const [dragging, setDragging] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selected = UNITS.find((unit) => unit.id === selectedId);
  const hovered = UNITS.find((unit) => unit.id === hoveredId);
  const bbqOpen = selectedId === BBQ_ID;

  const describe = (unit: ResolvedUnit) =>
    [
      `${t(COPY.unit)} ${unit.id}`,
      t(unit.block === "frente" ? COPY.frontBlock : COPY.sideBlock),
      t(unit.floor === 0 ? COPY.ground : COPY.upper),
      unit.studio ? t(COPY.product) : t(COPY.soon),
    ].join(" · ");

  const selectedSale = selected ? saleOf(selected.id) : undefined;
  const hoveredSale = hovered ? saleOf(hovered.id) : undefined;

  const statusCount = (status: OfferStatus) =>
    inventory.units.filter((u) => unitOffer(u.sale).status === status).length;

  const sceneUnits: SceneUnit[] = UNITS.map((unit) => {
    const sale = saleOf(unit.id);
    const status = sale ? unitOffer(sale.sale).status : undefined;
    const open = status === "available" || status === "partial";
    return {
      id: unit.id,
      face: unit.face,
      clickable: unit.studio !== undefined && sale !== undefined,
      status,
      dimmed: onlyAvailable && !open,
      label: sale ? `${describe(unit)}, ${priceLine(sale, locale)}` : describe(unit),
    };
  });

  // Esc fecha o painel e volta o mapa.
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedId(null);
        setView(INITIAL_VIEW);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  // A roda do mouse aproxima no ponto do cursor. Precisa de listener nativo
  // para poder cancelar a rolagem da pagina.
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width) * VIEW_W;
      const py = ((event.clientY - rect.top) / rect.height) * VIEW_H;
      const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
      setView((v) => zoomAt(v, factor, px, py));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragRef.current = { x: event.clientX, y: event.clientY, view };
    movedRef.current = false;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragRef.current;
    if (!start) return;
    const dxPx = event.clientX - start.x;
    const dyPx = event.clientY - start.y;
    if (!movedRef.current) {
      if (Math.hypot(dxPx, dyPx) < 5) return;
      movedRef.current = true;
      setDragging(true);
      // Captura so depois de arrastar, para o clique na unidade continuar funcionando.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const rect = event.currentTarget.getBoundingClientRect();
    setView(
      clampView({
        k: start.view.k,
        x: start.view.x + dxPx * (VIEW_W / rect.width),
        y: start.view.y + dyPx * (VIEW_H / rect.height),
      }),
    );
  };

  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  const openUnit = (id: string) => {
    if (movedRef.current) return;
    if (id === BBQ_ID) {
      setSelectedId(id);
      setView(focusView(project(...BBQ_FOCUS)));
      return;
    }
    const unit = UNITS.find((u) => u.id === id);
    const sale = saleOf(id);
    if (!unit?.studio || !sale) return;
    setSelectedId(id);
    setView(focusView(centroid(unit.face)));
    track("unit_click", { unit: id, status: unitOffer(sale.sale).status });
    // No celular o painel fica embaixo do mapa: leva a pessoa ate ele.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  };

  const toggleAvailable = () => {
    const next = !onlyAvailable;
    setOnlyAvailable(next);
    track("available_filter", { on: next });
  };

  const closePanel = () => {
    const wasOpen = selectedId !== null;
    setSelectedId(null);
    setView(INITIAL_VIEW);
    // No celular, volta para o mapa depois de fechar o painel.
    if (wasOpen && window.matchMedia("(max-width: 1023px)").matches) {
      mapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const zoomBy = (factor: number) => {
    setView((v) => zoomAt(v, factor, VIEW_W / 2, VIEW_H / 2));
  };

  const buttonClass =
    "flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink shadow-soft transition-colors hover:bg-cream";

  return (
    <section id="visao-aerea" className="bg-cream pt-28 pb-12 sm:pt-32 lg:pt-36">
      <Container>
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            {t(COPY.eyebrow)}
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {t(COPY.title)}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,32rem)_1fr] lg:items-start">
          <Reveal>
            <div className="relative overflow-hidden rounded-card bg-[#1a231b] shadow-soft-lg">
              <div
                ref={mapRef}
                className="relative aspect-[2/3] touch-none select-none overflow-hidden"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                style={{ cursor: dragging ? "grabbing" : "grab" }}
              >
                <svg
                  viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                  className="h-full w-full"
                  role="img"
                  aria-label={t(COPY.mapLabel)}
                >
                  <defs>
                    <radialGradient id="condo-vignette" cx="0.5" cy="0.55" r="0.75">
                      <stop offset="0.6" stopColor="#000" stopOpacity="0" />
                      <stop offset="1" stopColor="#000" stopOpacity="0.5" />
                    </radialGradient>
                  </defs>
                  <g
                    style={{
                      transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
                      transformOrigin: "0 0",
                      transition: dragging ? "none" : "transform 600ms ease-out",
                    }}
                  >
                    <CondoScene
                      units={sceneUnits}
                      bbqLabel={t(COPY.bbqPin)}
                      hoveredId={hoveredId}
                      selectedId={selectedId}
                      onSelect={openUnit}
                      onHover={setHoveredId}
                    />
                  </g>
                  <rect
                    width={VIEW_W}
                    height={VIEW_H}
                    fill="url(#condo-vignette)"
                    style={{ pointerEvents: "none" }}
                  />
                </svg>
              </div>

              {hovered && hoveredSale && hovered.id !== selectedId && (
                <HoverCard
                  at={screenPercent(centroid(hovered.face), view)}
                  title={`${t(COPY.unit)} ${hovered.id}`}
                  subtitle={`${t(hovered.block === "frente" ? COPY.frontBlock : COPY.sideBlock)} · ${t(hovered.floor === 0 ? COPY.ground : COPY.upper)}`}
                  status={unitOffer(hoveredSale.sale).status}
                  statusLabel={t(OFFER_STATUS_LABEL[unitOffer(hoveredSale.sale).status])}
                  price={priceLine(hoveredSale, locale)}
                />
              )}

              <div className="absolute right-3 bottom-3 flex flex-col gap-2">
                <button type="button" className={buttonClass} aria-label={t(COPY.zoomIn)} title={t(COPY.zoomIn)} onClick={() => zoomBy(1.25)}>
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" className={buttonClass} aria-label={t(COPY.zoomOut)} title={t(COPY.zoomOut)} onClick={() => zoomBy(0.8)}>
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" className={buttonClass} aria-label={t(COPY.reset)} title={t(COPY.reset)} onClick={closePanel}>
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              <ul aria-label={t(COPY.legend)} className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-ink-soft">
                {LEGEND_ORDER.map((status) => (
                  <li key={status} className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-sm" style={{ background: STATUS_COLOR[status].swatch }} aria-hidden="true" />
                    {`${t(OFFER_STATUS_LABEL[status])} (${statusCount(status)})`}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={toggleAvailable}
                aria-pressed={onlyAvailable}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  onlyAvailable ? "border-olive bg-olive text-cream" : "border-line text-ink hover:bg-surface",
                )}
              >
                {t(COPY.onlyAvailable)}
              </button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              {hoveredId === BBQ_ID ? `${t(COPY.leisure)} · ${t(COPY.bbq)}` : t(COPY.hint)}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div ref={panelRef} className="scroll-mt-24">
            {bbqOpen ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  {t(COPY.leisure)}
                </p>
                <div className="mt-4 overflow-hidden rounded-card bg-surface shadow-soft">
                  <BarbecueIllustration title={`${t(COPY.leisure)}: ${t(COPY.bbq)}`} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{t(COPY.bbq)}</h3>
                <p className="mt-2 text-ink-soft">{t(COPY.bbqText)}</p>
                <p className="mt-1 text-xs text-ink-soft">{t(COPY.illustrative)}</p>
                <button
                  type="button"
                  onClick={closePanel}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
                >
                  {t(COPY.close)}
                </button>
              </div>
            ) : selected?.studio && selectedSale ? (
              <UnitPanel
                key={selected.id}
                unit={selectedSale}
                studio={selected.studio}
                video={selected.video}
                onClose={closePanel}
              />
            ) : (
              <p className="text-lg leading-relaxed text-ink-soft">{t(COPY.panelHint)}</p>
            )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

interface HoverCardProps {
  at: { left: number; top: number };
  title: string;
  subtitle: string;
  status: OfferStatus;
  statusLabel: string;
  price: string;
}

/** Cartao escuro sobre a unidade apontada (so no mouse ou foco do teclado). */
function HoverCard({ at, title, subtitle, status, statusLabel, price }: HoverCardProps) {
  const left = Math.min(80, Math.max(20, at.left));
  const below = at.top < 30;
  return (
    <div
      role="status"
      className="pointer-events-none absolute z-10 w-56 rounded-xl bg-[#0e130e]/95 px-3 py-2.5 text-cream shadow-soft-lg"
      style={{
        left: `${left}%`,
        top: `${at.top}%`,
        transform: below ? "translate(-50%, 18px)" : "translate(-50%, calc(-100% - 18px))",
      }}
    >
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-cream/70">{subtitle}</p>
      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLOR[status].swatch }} aria-hidden="true" />
        {statusLabel}
      </p>
      {price !== statusLabel && <p className="mt-0.5 text-xs text-cream/85">{price}</p>}
    </div>
  );
}
