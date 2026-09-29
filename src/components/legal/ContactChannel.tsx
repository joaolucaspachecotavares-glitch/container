import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const linkClass = "font-medium text-olive underline";

interface ContactChannelProps {
  /** E-mail de contato. Vazio => usa so o WhatsApp. */
  email: string;
  /** Com e-mail, acrescenta "ou WhatsApp ..." ao final. */
  withWhatsApp?: boolean;
}

/** Canal de contato das paginas legais: "e-mail x" ou "WhatsApp y". */
export function ContactChannel({ email, withWhatsApp = false }: ContactChannelProps) {
  const whatsApp = (
    <>
      WhatsApp{" "}
      <a
        className={linkClass}
        href={buildWhatsAppUrl(defaultWhatsAppMessage)}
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
      e-mail{" "}
      <a className={linkClass} href={`mailto:${email}`}>
        {email}
      </a>
      {withWhatsApp && <> ou {whatsApp}</>}
    </>
  );
}
