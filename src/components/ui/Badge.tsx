import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "success" | "warning" | "muted" | "light";

const tones: Record<Tone, string> = {
  neutral: "bg-olive/10 text-olive-dark",
  success: "bg-[#3c4a26]/12 text-olive-dark",
  warning: "bg-terracotta/15 text-terracotta",
  muted: "bg-ink/8 text-ink-soft",
  light: "bg-cream/15 text-cream",
};

interface BadgeProps {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  /** Icone opcional a esquerda (ex.: para nao depender so de cor). */
  icon?: ReactNode;
}

export function Badge({ tone = "neutral", className, children, icon }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
