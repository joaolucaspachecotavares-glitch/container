import { VIEW_H, VIEW_W, type Pt } from "./condoGeometry";

/* Zoom e arrastar do mapa aéreo, em unidades do viewBox do SVG. */
export const MIN_K = 1;
export const MAX_K = 4;
export const FOCUS_K = 2.4;

export interface View {
  k: number;
  x: number;
  y: number;
}

export const INITIAL_VIEW: View = { k: 1, x: 0, y: 0 };

/** Impede o mapa de sair da tela. */
export function clampView(v: View): View {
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
export function zoomAt(v: View, factor: number, px: number, py: number): View {
  const k = Math.min(MAX_K, Math.max(MIN_K, v.k * factor));
  const ratio = k / v.k;
  return clampView({ k, x: px - (px - v.x) * ratio, y: py - (py - v.y) * ratio });
}

/**
 * A roda do mouse rola a página; só aproxima com Ctrl ou ⌘. A pinça do trackpad
 * chega como `wheel` com `ctrlKey`, então também aproxima.
 */
export function wheelIntent(event: { ctrlKey: boolean; metaKey: boolean }): "zoom" | "scroll" {
  return event.ctrlKey || event.metaKey ? "zoom" : "scroll";
}

/**
 * Vista depois de um gesto de dois dedos: os dedos foram de (a0, b0) para (a1, b1),
 * em unidades do mapa. A distância entre eles dá o zoom; o ponto do mapa que estava
 * entre os dedos acompanha o ponto do meio.
 */
export function twoFingerView(start: View, a0: Pt, b0: Pt, a1: Pt, b1: Pt): View {
  const d0 = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]);
  const d1 = Math.hypot(b1[0] - a1[0], b1[1] - a1[1]);
  const factor = d0 > 0 ? d1 / d0 : 1;
  const k = Math.min(MAX_K, Math.max(MIN_K, start.k * factor));
  const m0: Pt = [(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2];
  const m1: Pt = [(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2];
  const qx = (m0[0] - start.x) / start.k;
  const qy = (m0[1] - start.y) / start.k;
  return clampView({ k, x: m1[0] - qx * k, y: m1[1] - qy * k });
}

/**
 * Zoom de um evento de roda com Ctrl/⌘, proporcional ao deslocamento: a pinça do
 * trackpad manda muitos eventos pequenos (zoom suave), a roda do mouse manda
 * "dentes" grandes (~1/5 por dente). `deltaMode` 1 = linhas.
 */
export function wheelZoomFactor(deltaY: number, deltaMode: number): number {
  const factor = Math.exp(-deltaY * (deltaMode === 1 ? 0.05 : 0.002));
  return Math.min(1.25, Math.max(0.8, factor));
}

type FocusTarget = { tagName?: string; closest?: (_selector: string) => unknown } | null;

/** Esc fecha o painel, menos com o foco num campo ou no formulário de lead (perderia o que foi digitado). */
export function escapeClosesPanel(target: FocusTarget): boolean {
  if (!target) return true;
  if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT") return false;
  return !target.closest?.("form");
}
