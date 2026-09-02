import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

/**
 * Botao flutuante de WhatsApp.
 * Respeita areas seguras em dispositivos moveis (env(safe-area-inset-*))
 * e nao obstrui o conteudo principal.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Box Living Studios no WhatsApp"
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
