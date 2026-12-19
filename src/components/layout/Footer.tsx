import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

const FOOTER_GROUPS = [
  {
    title: "Atlas & Exploration",
    links: [
      { href: "/atlas", label: "3D Human Atlas" },
      { href: "/systems", label: "Anatomical Systems" },
      { href: "/specimens", label: "Specimen Explorer" },
      { href: "/specimens/femur", label: "Femur Reference" },
      { href: "/microscopic", label: "Microscopic Explorer" },
    ],
  },
  {
    title: "Scientific Labs",
    links: [
      { href: "/labs/physiology", label: "Physiology Laboratory" },
      { href: "/labs/biomechanics", label: "Biomechanics Laboratory" },
      { href: "/imaging", label: "Medical Imaging Studio" },
      { href: "/catalogue", label: "Anatomical Catalogue" },
    ],
  },
  {
    title: "Learning & Platform",
    links: [
      { href: "/learn", label: "Anatomy Learning Center" },
      { href: "/search", label: "Global Search" },
      { href: "/about", label: "About CORVANT" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-corvant-border bg-corvant-surface/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-corvant-text">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/10 text-corvant-cyan">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-bold tracking-[0.2em]">CORVANT</div>
                <div className="text-[10px] tracking-[0.18em] text-corvant-muted">
                  THE HUMAN ATLAS
                </div>
              </div>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-corvant-muted">
              Every Layer. Every Structure. Every Detail. An interactive scientific
              platform for exploring human anatomy from external form to microscopic
              architecture.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-text">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-corvant-muted transition-colors hover:text-corvant-cyan"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-corvant-border pt-6 text-[11px] text-corvant-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Educational platform only — not a medical diagnostic tool. Built-in 3D models
            and schematic imaging plates are illustrative procedural representations.
          </p>
          <p className="shrink-0">CORVANT — THE HUMAN ATLAS</p>
        </div>
      </div>
    </footer>
  );
}
