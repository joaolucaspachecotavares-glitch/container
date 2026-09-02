import { Mail, MessageCircle, Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig } from "@/config/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-olive-dark text-cream/80">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo variant="light" width={168} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Studios mobiliados construidos a partir de containers. Design
              inteligente, conforto e arquitetura sustentavel.
            </p>
          </div>

          <nav aria-label="Navegacao do rodape">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">
              Navegacao
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">
              Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.whatsappLabel}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.social.instagram && (
                <li>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.social.instagramHandle}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={siteConfig.privacyPolicyUrl}
              className="transition-colors hover:text-cream"
            >
              Politica de privacidade
            </a>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-cream/45">
          {siteConfig.contentDisclaimer}
        </p>
      </Container>
    </footer>
  );
}
