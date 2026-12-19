"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { useAssistant } from "@/store/assistant-store";
import { MobileNav, type NavLinkItem } from "./MobileNav";
import { CommandSearchModal } from "./CommandSearchModal";

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { href: "/atlas", label: "Human Atlas", description: "Interactive 10-layer 3D viewer" },
  { href: "/systems", label: "Systems", description: "All 11 anatomical organ systems" },
  { href: "/specimens", label: "Specimens", description: "Detailed organ & bone explorer" },
  { href: "/microscopic", label: "Microscopic", description: "Multi-scale cellular exploration" },
  { href: "/labs/physiology", label: "Physiology Lab", description: "Dynamic biological simulations" },
  { href: "/labs/biomechanics", label: "Biomechanics", description: "Joint ROM & movement planes" },
  { href: "/imaging", label: "Imaging Studio", description: "Schematic cross-sectional plates" },
  { href: "/catalogue", label: "Catalogue", description: "Directory & knowledge graph" },
  { href: "/learn", label: "Learn", description: "Tours, exercises & quizzes" },
  { href: "/about", label: "About", description: "Mission & provenance policy" },
];

const HEADER_COMPACT_LINKS: NavLinkItem[] = [
  { href: "/atlas", label: "Atlas" },
  { href: "/systems", label: "Systems" },
  { href: "/specimens", label: "Specimens" },
  { href: "/microscopic", label: "Microscopic" },
  { href: "/labs/physiology", label: "Physiology" },
  { href: "/labs/biomechanics", label: "Biomechanics" },
  { href: "/imaging", label: "Imaging" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/learn", label: "Learn" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openDrawer } = useAssistant();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-corvant-border/90 bg-corvant-bg/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-corvant-border p-2 text-corvant-muted hover:text-corvant-text lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Link href="/" className="flex items-center gap-2.5 text-corvant-text shrink-0">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-corvant-cyan/45 bg-corvant-cyan/10 text-corvant-cyan shadow-cyan-glow">
                <Compass className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-[0.2em]">CORVANT</div>
                <div className="hidden text-[9px] tracking-[0.2em] text-corvant-muted sm:block">
                  THE HUMAN ATLAS
                </div>
              </div>
            </Link>
          </div>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
            {HEADER_COMPACT_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-corvant-cyan/15 text-corvant-cyan border border-corvant-cyan/30"
                      : "text-corvant-muted border border-transparent hover:bg-corvant-panel/70 hover:text-corvant-text"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global anatomical search"
              className="flex h-9 items-center gap-2 rounded-lg border border-corvant-border bg-corvant-surface px-3 text-xs text-corvant-muted transition-colors hover:border-corvant-cyan/40 hover:text-corvant-text"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="hidden rounded border border-corvant-border px-1.5 py-0.5 text-[10px] xl:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => openDrawer({ currentRoute: pathname })}
              aria-label="Open AI Anatomy Assistant"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/12 px-3 text-xs font-medium text-corvant-cyan transition-colors hover:bg-corvant-cyan/22"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Assistant</span>
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={PRIMARY_NAV_LINKS}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAssistant={() => openDrawer({ currentRoute: pathname })}
      />

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
