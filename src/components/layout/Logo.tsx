import Image from "next/image";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

interface LogoProps {
  className?: string;
  variant?: "default" | "light";
  /** Largura renderizada em px (altura calculada pela proporcao do arquivo). */
  width?: number;
}

/** Logo oficial recortado do arquivo fornecido pela marca. */
const LOGO_ASPECT = 820 / 650;

export function Logo({ className, variant = "default", width = 168 }: LogoProps) {
  const src = "/images/brand/box-living-logo-studios.webp";

  return (
    <Image
      src={src}
      alt={siteConfig.name}
      width={width}
      height={Math.round(width / LOGO_ASPECT)}
      priority
      className={cn("h-auto w-auto", className)}
      style={{
        width,
        height: "auto",
        filter: variant === "light" ? "brightness(0) invert(1)" : undefined,
      }}
    />
  );
}
