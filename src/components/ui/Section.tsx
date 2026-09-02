import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Fundo da secao. */
  tone?: "cream" | "white" | "olive";
  /** Remove o padding vertical padrao. */
  flush?: boolean;
}

const toneClasses: Record<NonNullable<SectionProps["tone"]>, string> = {
  cream: "bg-cream text-ink",
  white: "bg-surface text-ink",
  olive: "bg-olive-dark text-cream",
};

export function Section({
  id,
  className,
  children,
  tone = "cream",
  flush = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        toneClasses[tone],
        !flush && "py-16 sm:py-20 lg:py-28",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.18em]",
            tone === "dark" ? "text-terracotta" : "text-terracotta",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl font-semibold tracking-tight sm:text-4xl",
          tone === "light" && "text-cream",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            tone === "dark" ? "text-ink-soft" : "text-cream/80",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
