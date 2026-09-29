import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

/** Largura maxima consistente + gutters responsivos. */
export function Container({ className, children }: ContainerProps) {
  return <div className={cn("container-page", className)}>{children}</div>;
}
