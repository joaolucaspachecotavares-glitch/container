"use client";

import Link from "next/link";
import { Mail, MessageCircle, Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig } from "@/config/site";
import { registrationLine } from "@/lib/registration";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { useLocale } from "@/i18n/LocaleProvider";
import { ui } from "@/i18n/ui";
import { hasAnalytics, openCookiePreferences } from "./CookieConsent";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const year = new Date().getFullYear();
  const { t, href, locale } = useLocale();
  const registration = registrationLine(siteConfig.legal.registration, locale);

  return (
    <footer className="bg-olive-dark text-cream">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo variant="light" width={132} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream">
              {t(ui.footerTagline)}
            </p>
          </div>

          <nav aria-label={t(ui.footerNav)}>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">
              {t(ui.footerNavigation)}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={href(link.href)}
                    className="text-cream underline-offset-4 transition-colors hover:underline"
                  >
                    {t(link.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">
              {t(ui.footerContact)}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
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
            &copy; {year} {siteConfig.name}. {t(ui.allRightsReserved)}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={href(siteConfig.privacyPolicyUrl)}
              className="text-cream underline-offset-4 transition-colors hover:underline"
            >
              {t(ui.privacyPolicy)}
            </Link>
            <Link
              href={href(siteConfig.termsUrl)}
              className="text-cream underline-offset-4 transition-colors hover:underline"
            >
              {t(ui.termsOfUse)}
            </Link>
            {hasAnalytics && (
              <button
                type="button"
                onClick={openCookiePreferences}
                className="text-cream underline-offset-4 transition-colors hover:underline"
              >
                {t(ui.cookiePreferences)}
              </button>
            )}
            <LanguageSwitcher tone="dark" />
          </div>
        </div>

        {registration && <p className="mt-6 text-xs text-cream">{registration}</p>}

        <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-cream">
          {t(siteConfig.contentDisclaimer)}
        </p>
      </Container>
    </footer>
  );
}
