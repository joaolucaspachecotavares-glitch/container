"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const TABS = [
  { href: "/admin", label: "Unidades" },
  { href: "/admin/leads", label: "Leads" },
];

export function AdminTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="Seções do painel" className="flex gap-1 rounded-full border border-line bg-surface p-1 text-sm font-semibold">
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-1.5 transition-colors",
              active ? "bg-olive text-cream" : "text-ink-soft hover:text-ink",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
