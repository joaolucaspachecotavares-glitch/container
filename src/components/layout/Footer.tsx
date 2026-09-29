import Link from "next/link";
import { Mail, MessageCircle, Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig } from "@/config/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-olive-dark text-cream">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo variant="light" width={132} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream">
              Studios mobiliados construídos a partir de containers. Design
              inteligente, conforto e arquitetura sustentável.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream underline-offset-4 transition-colors hover:underline"
                  >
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
                  className="inline-flex items-center gap-2 text-cream underline-offset-4 transition-colors hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.whatsappLabel}
                </a>
              </li>
              {siteConfig.contact.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2 text-cream underline-offset-4 transition-colors hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {siteConfig.social.instagram && (
                <li>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cream underline-offset-4 transition-colors hover:underline"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.social.instagramHandle}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/25 pt-6 text-xs text-cream sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={siteConfig.privacyPolicyUrl}
              className="text-cream underline-offset-4 transition-colors hover:underline"
            >
              Política de privacidade
            </Link>
            <Link
              href={siteConfig.termsUrl}
              className="text-cream underline-offset-4 transition-colors hover:underline"
            >
              Termos de uso
            </Link>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-cream">
          {siteConfig.contentDisclaimer}
        </p>
      </Container>
    </footer>
  );
}
