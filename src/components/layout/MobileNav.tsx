"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Compass, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

export interface NavLinkItem {
  href: string;
  label: string;
  description?: string;
}

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  onOpenSearch: () => void;
  onOpenAssistant: () => void;
}

export function MobileNav({
  open,
  onClose,
  links,
  onOpenSearch,
  onOpenAssistant,
}: MobileNavProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      onClick={onClose}
    >
      <div
        className="flex h-full w-80 max-w-[85vw] flex-col border-r border-corvant-border bg-corvant-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-corvant-border px-4 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5 text-corvant-text"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/10 text-corvant-cyan">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <div className="text-sm font-bold tracking-[0.18em]">CORVANT</div>
              <div className="text-[10px] tracking-[0.16em] text-corvant-muted">THE HUMAN ATLAS</div>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-corvant-muted hover:bg-corvant-panel hover:text-corvant-text"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-2 border-b border-corvant-border px-4 py-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex flex-1 items-center gap-2 rounded-lg border border-corvant-border bg-corvant-bg px-3 py-2 text-xs text-corvant-muted hover:border-corvant-cyan/40"
          >
            <Search className="h-3.5 w-3.5" />
            Search atlas...
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAssistant();
            }}
            aria-label="Open anatomy assistant"
            className="flex items-center gap-1.5 rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/10 px-3 py-2 text-xs font-medium text-corvant-cyan"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 corvant-scrollbar" aria-label="Mobile sections">
          <ul className="space-y-1">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "bg-corvant-cyan/15 text-corvant-cyan border border-corvant-cyan/30 font-medium"
                        : "text-corvant-text/90 border border-transparent hover:bg-corvant-panel"
                    )}
                  >
                    <div>{item.label}</div>
                    {item.description && (
                      <div className="mt-0.5 text-[11px] text-corvant-muted">{item.description}</div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
