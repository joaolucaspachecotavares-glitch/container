"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle, X } from "lucide-react";
import { LeadForm } from "@/components/lead/LeadForm";
import { SmartImage } from "@/components/ui/SmartImage";
import type { InventoryUnit } from "@/data/inventory";
import type { Studio } from "@/data/studios";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { unitOffer, type ShareSlot } from "@/lib/sales/offer";
import { OFFER_STATUS_LABEL, feeLine, formatBRL, purchaseOptions, type SaleOption } from "@/lib/sales/present";
import { unitWhatsAppMessage } from "@/lib/sales/whatsapp-sale";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { STATUS_COLOR } from "./CondoScene";

const COPY = {
  unit: { pt: "Unidade", es: "Unidad", en: "Unit" },
  ground: { pt: "Térreo", es: "Planta baja", en: "Ground floor" },
  upper: { pt: "Superior", es: "Planta alta", en: "Upper floor" },
  frontBlock: { pt: "Bloco da frente", es: "Bloque del frente", en: "Front block" },
  sideBlock: { pt: "Bloco lateral", es: "Bloque lateral", en: "Side block" },
  product: { pt: "Studio 20 m²", es: "Studio 20 m²", en: "20 m² Studio" },
  shares: { pt: "Cotas", es: "Fracciones", en: "Shares" },
  freeOf: { pt: "livres", es: "libres", en: "free" },
  whole: { pt: "Unidade inteira", es: "Unidad entera", en: "Whole unit" },
  wholeTerms: { pt: "em até 3x", es: "hasta en 3 pagos", en: "in up to 3 instalments" },
  share: { pt: "Cota (1 de {n})", es: "Fracción (1 de {n})", en: "Share (1 of {n})" },
  shareTerms: { pt: "à vista", es: "al contado", en: "paid upfront" },
  fee: { pt: "Taxa de administração", es: "Tasa de administración", en: "Management fee" },
  plan: { pt: "Planta", es: "Planta", en: "Floor plan" },
  video: { pt: "Vídeo", es: "Video", en: "Video" },
  videoSoon: { pt: "Vídeo em breve", es: "Video próximamente", en: "Video coming soon" },
  leadToggle: { pt: "Receber planta e condições", es: "Recibir planta y condiciones", en: "Get the floor plan and terms" },
  details: { pt: "Ver detalhes do studio", es: "Ver detalles del studio", en: "See studio details" },
  close: { pt: "Fechar", es: "Cerrar", en: "Close" },
  soldNote: {
    pt: "Esta unidade já foi vendida. Veja as outras no mapa.",
    es: "Esta unidad ya fue vendida. Mira las otras en el mapa.",
    en: "This unit has been sold. See the others on the map.",
  },
  slot: {
    pt: "Cotas: {list}",
    es: "Fracciones: {list}",
    en: "Shares: {list}",
  },
} satisfies Record<string, L10n>;

const SLOT_LABEL: Record<ShareSlot, L10n> = {
  free: { pt: "livre", es: "libre", en: "free" },
  reserved: { pt: "reservada", es: "reservada", en: "reserved" },
  sold: { pt: "vendida", es: "vendida", en: "sold" },
};

const SLOT_CLASS: Record<ShareSlot, string> = {
  free: "border-[#76d494] bg-[#76d494]/15",
  reserved: "border-[#78b4ec] bg-[#78b4ec]/60",
  sold: "border-[#8a8f8a] bg-[#8a8f8a]",
};

const BUTTON_LABEL: Record<SaleOption, L10n> = {
  whole: { pt: "Comprar inteira", es: "Comprar entera", en: "Buy the whole unit" },
  share: { pt: "Comprar cota", es: "Comprar fracción", en: "Buy a share" },
  waitlist: { pt: "Entrar na lista de espera", es: "Entrar en la lista de espera", en: "Join the waiting list" },
};

interface UnitPanelProps {
  unit: InventoryUnit;
  studio: Studio;
  video?: { src: string; poster?: string };
  onClose: () => void;
}

export function UnitPanel({ unit, studio, video, onClose }: UnitPanelProps) {
  const { t, locale, href } = useLocale();
  const [tab, setTab] = useState<"plan" | "video">("plan");
  const [leadOpen, setLeadOpen] = useState(false);
  const offer = unitOffer(unit.sale);
  const options = purchaseOptions(offer);
  const total = unit.sale.sharesTotal;

  return (
    <div className="rounded-card bg-[#1a231b] p-5 text-cream shadow-soft-lg sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e9a46f]">
            {`${t(unit.block === "frente" ? COPY.frontBlock : COPY.sideBlock)} · ${t(unit.floor === 0 ? COPY.ground : COPY.upper)}`}
          </p>
          <h3 className="mt-1 text-3xl font-semibold tracking-tight text-cream">{`${t(COPY.unit)} ${unit.code}`}</h3>
          <p className="mt-1 text-sm text-cream/70">{t(COPY.product)}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t(COPY.close)}
          title={t(COPY.close)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold"
        >
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLOR[offer.status].swatch }} aria-hidden="true" />
          {t(OFFER_STATUS_LABEL[offer.status])}
        </span>
        <span className="flex items-center gap-1.5" role="img" aria-label={t(COPY.slot).replace("{list}", offer.slots.map((s) => t(SLOT_LABEL[s])).join(", "))}>
          {offer.slots.map((slot, i) => (
            <span key={i} className={cn("h-4 w-4 rounded border-2", SLOT_CLASS[slot])} />
          ))}
        </span>
        <span className="text-xs text-cream/70">
          {`${offer.sharesFree}/${total} ${t(COPY.shares).toLowerCase()} ${t(COPY.freeOf)}`}
        </span>
      </div>

      {(offer.canBuyWhole || offer.canBuyShare) && (
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {offer.canBuyWhole && (
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-xs text-cream/70">{t(COPY.whole)}</dt>
              <dd className="mt-0.5 text-xl font-semibold">{formatBRL(unit.wholePrice, locale)}</dd>
              <dd className="text-xs text-cream/70">{t(COPY.wholeTerms)}</dd>
            </div>
          )}
          {offer.canBuyShare && (
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-xs text-cream/70">{t(COPY.share).replace("{n}", String(total))}</dt>
              <dd className="mt-0.5 text-xl font-semibold">{formatBRL(unit.sharePrice, locale)}</dd>
              <dd className="text-xs text-cream/70">{t(COPY.shareTerms)}</dd>
            </div>
          )}
        </dl>
      )}

      {offer.status === "sold" ? (
        <p className="mt-5 text-sm text-cream/80">{t(COPY.soldNote)}</p>
      ) : (
        <p className="mt-4 text-sm text-cream/80">
          <span className="text-cream/60">{t(COPY.fee)}: </span>
          {feeLine(unit, locale)}
        </p>
      )}

      {options.length > 0 && (
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {options.map((option, i) => (
            <a
              key={option}
              href={buildWhatsAppUrl(unitWhatsAppMessage(unit, option, locale))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { unit: unit.code, option })}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                i === 0 ? "bg-[#e9a46f] text-[#1a231b] hover:bg-[#f0b886]" : "border border-cream/40 text-cream hover:bg-white/10",
              )}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t(BUTTON_LABEL[option])}
            </a>
          ))}
        </div>
      )}

      {options.length > 0 && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setLeadOpen((open) => !open)}
            aria-expanded={leadOpen}
            aria-controls={`lead-${unit.code}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cream underline-offset-4 hover:underline"
          >
            {t(COPY.leadToggle)}
            <ChevronDown className={cn("h-4 w-4 transition-transform", leadOpen && "rotate-180")} aria-hidden="true" />
          </button>
          {leadOpen && (
            <div id={`lead-${unit.code}`} className="mt-3">
              <LeadForm unitCode={unit.code} options={options} />
            </div>
          )}
        </div>
      )}

      <div className="mt-6 inline-flex rounded-full bg-white/10 p-1 text-sm font-semibold">
        {(["plan", "video"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            aria-pressed={tab === key}
            className={cn(
              "rounded-full px-4 py-1.5 transition-colors",
              tab === key ? "bg-cream text-ink" : "text-cream/70 hover:text-cream",
            )}
          >
            {t(key === "plan" ? COPY.plan : COPY.video)}
          </button>
        ))}
      </div>

      <div className="mt-3">
        {tab === "plan" ? (
          <SmartImage
            src={studio.floorPlan.src}
            alt={t(studio.floorPlan.alt)}
            ratio="4/3"
            fit="contain"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="rounded-xl bg-cream"
          />
        ) : video ? (
          <video
            key={unit.code}
            src={video.src}
            poster={video.poster}
            className="aspect-video w-full rounded-xl bg-black object-cover"
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-xl bg-black/40 text-sm font-medium">
            {t(COPY.videoSoon)}
          </div>
        )}
      </div>

      <Link
        href={href(`/studios/${studio.id}`)}
        className="mt-5 inline-flex text-sm font-semibold text-[#e9a46f] underline-offset-4 hover:underline"
      >
        {t(COPY.details)}
      </Link>
    </div>
  );
}
