"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  placeholder: {
    pt: "Foto real da Box Living",
    es: "Foto real de Box Living",
    en: "Real photo of Box Living",
  },
} satisfies Record<string, L10n>;

interface SmartImageProps {
  src: string;
  alt: string;
  /** Proporcao css, ex.: "4/3", "16/10", "3/4", "1/1". */
  ratio?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  /** Apenas para a imagem principal acima da dobra. */
  priority?: boolean;
  /** Rotulo do placeholder (o que colocar aqui). */
  placeholderLabel?: string;
  /** "cover" preenche e corta; "contain" mostra a imagem inteira (ex.: plantas). */
  fit?: "cover" | "contain";
}

/**
 * next/image com fallback elegante: se o arquivo real ainda nao existir
 * (erro de carregamento), exibe um placeholder de marca com o nome esperado
 * do arquivo. A ausencia de uma imagem nunca quebra o layout.
 */
export function SmartImage({
  src,
  alt,
  ratio = "4/3",
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  placeholderLabel,
  fit = "cover",
}: SmartImageProps) {
  const { t } = useLocale();
  const [failed, setFailed] = useState(false);
  const label = placeholderLabel ?? src.split("/").pop() ?? "imagem";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card bg-line/60",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {failed ? (
        <div className="placeholder-stripes absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <ImageOff className="h-6 w-6 text-olive/50" aria-hidden="true" />
          <span className="text-xs font-medium text-ink-soft">
            {t(COPY.placeholder)}
          </span>
          <code className="rounded bg-surface/80 px-2 py-0.5 text-[11px] text-ink-soft">
            {label}
          </code>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(fit === "contain" ? "object-contain" : "object-cover", imageClassName)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
