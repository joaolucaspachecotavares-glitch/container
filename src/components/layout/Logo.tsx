import Image from "next/image";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

interface LogoProps {
  className?: string;
  variant?: "default" | "light";
  /** Largura renderizada em px (altura calculada pela proporcao do arquivo). */
  width?: number;
}

/**
 * Logo da marca.
 * Arquivo em /public/images/brand/box-living-logo.svg (placeholder editorial).
 * Para usar o logo oficial em PNG, veja instrucoes no README ("Trocar o logo").
 * A versao "light" usa o logo monocromatico claro para fundos escuros.
 */
/** Proporcao do arquivo SVG do logo (viewBox 330 x 104). */
const LOGO_ASPECT = 330 / 104;

export function Logo({ className, variant = "default", width = 168 }: LogoProps) {
  const src =
    variant === "light"
      ? "/images/brand/box-living-logo-light.svg"
      : "/images/brand/box-living-logo.svg";

  return (
    <Image
      src={src}
      alt={siteConfig.name}
      width={width}
      height={Math.round(width / LOGO_ASPECT)}
      priority
      className={cn("h-auto w-auto", className)}
      style={{ width, height: "auto" }}
    />
  );
}
