"use client";

import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const COPY = {
  email: { pt: "e-mail", es: "correo electrónico", en: "email" },
  or: { pt: "ou", es: "o", en: "or" },
} satisfies Record<string, L10n>;

const linkClass = "font-medium text-olive underline";

interface ContactChannelProps {
  /** E-mail de contato. Vazio => usa so o WhatsApp. */
  email: string;
  /** Com e-mail, acrescenta "ou WhatsApp ..." ao final. */
  withWhatsApp?: boolean;
}

/** Canal de contato das paginas legais: "e-mail x" ou "WhatsApp y". */
export function ContactChannel({ email, withWhatsApp = false }: ContactChannelProps) {
  const { t } = useLocale();

  const whatsApp = (
    <>
      WhatsApp{" "}
      <a
        className={linkClass}
        href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
        target="_blank"
        rel="noopener noreferrer"
      >
        {siteConfig.contact.whatsappLabel}
      </a>
    </>
  );

  if (!email) return whatsApp;

  return (
    <>
      {t(COPY.email)}{" "}
      <a className={linkClass} href={`mailto:${email}`}>
        {email}
      </a>
      {withWhatsApp && <> {t(COPY.or)} {whatsApp}</>}
    </>
  );
}
