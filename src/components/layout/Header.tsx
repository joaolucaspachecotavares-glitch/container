"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { navLinks } from "@/config/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { useLocale } from "@/i18n/LocaleProvider";
import { ui } from "@/i18n/ui";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, href } = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const whatsappUrl = buildWhatsAppUrl(t(defaultWhatsAppMessage));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-cream/90 shadow-soft backdrop-blur"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link href={href("/#top")} className="flex items-center" aria-label={t(ui.homeLinkLabel)}>
          <Logo width={76} />
        </Link>

        <nav aria-label={t(ui.mainNav)} className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-ink">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={href(link.href)}
                  className="transition-colors hover:text-olive"
                >
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <Button as="a" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {t(ui.consultAvailability)}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
          aria-label={menuOpen ? t(ui.closeMenu) : t(ui.openMenu)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-line bg-cream lg:hidden"
      >
        <Container className="py-4">
          <ul className="flex flex-col text-base font-medium text-ink">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={href(link.href)}
                  className="block rounded-lg px-2 py-3 transition-colors hover:bg-olive/5 hover:text-olive"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-center">
            <LanguageSwitcher />
          </div>
          <Button
            as="a"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 w-full"
            size="lg"
            onClick={() => setMenuOpen(false)}
          >
            {t(ui.consultAvailability)}
          </Button>
        </Container>
      </div>
    </header>
  );
}
