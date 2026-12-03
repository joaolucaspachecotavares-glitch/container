"use client";

import { MessageCircle } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const COPY = {
  ariaLabel: {
    pt: "Falar com a Box Living Studios no WhatsApp",
    es: "Hablar con Box Living Studios por WhatsApp",
    en: "Chat with Box Living Studios on WhatsApp",
  },
} satisfies Record<string, L10n>;

/**
 * Botao flutuante de WhatsApp.
 * Respeita areas seguras em dispositivos moveis (env(safe-area-inset-*))
 * e nao obstrui o conteudo principal.
 */
export function WhatsAppFloat() {
  const { t } = useLocale();

  return (
    <a
      href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(COPY.ariaLabel)}
      className="fixed z-40 inline-flex items-center gap-2 rounded-pill bg-olive-dark px-4 py-3 text-sm font-semibold text-white shadow-soft-lg transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
