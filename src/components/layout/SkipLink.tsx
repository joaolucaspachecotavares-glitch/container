"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { ui } from "@/i18n/ui";

/** Link de acessibilidade: pula o cabecalho e vai direto ao conteudo principal. */
export function SkipLink() {
  const { t } = useLocale();

  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-olive-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      {t(ui.skipToContent)}
    </a>
  );
}
