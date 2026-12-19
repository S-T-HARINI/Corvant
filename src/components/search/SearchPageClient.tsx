"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getSearchSuggestions, searchAnatomy } from "@/lib/search-engine";
import { EmptyState } from "@/components/ui/EmptyState";

export function SearchPageClient({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const res = useMemo(() => searchAnatomy(query, 50), [query]);
  const suggestions = useMemo(() => getSearchSuggestions(""), []);

  return (
    <div className="space-y-6">
      <div className="relative max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-corvant-cyan" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search anatomical terms, synonyms, systems, or body regions..."
          aria-label="Search CORVANT anatomical catalogue"
          className="h-12 w-full rounded-xl border border-corvant-border bg-corvant-surface pl-11 pr-4 text-sm text-corvant-text placeholder:text-corvant-muted focus:border-corvant-cyan focus:outline-none"
        />
      </div>

      {!query.trim() ? (
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-corvant-muted">
            Common Terms & Synonyms
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-corvant-border bg-corvant-surface px-3.5 py-1.5 text-xs text-corvant-text hover:border-corvant-cyan/50 hover:text-corvant-cyan"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      ) : res.results.length === 0 ? (
        <EmptyState
          title={`No matches for "${query}"`}
          description="Try a canonical anatomical name (e.g. Femur, Trachea, Scapula) or a common synonym (e.g. thigh bone, windpipe, shoulder blade)."
        />
      ) : (
        <div className="space-y-6">
          <p className="text-xs text-corvant-muted">
            Found <strong className="text-corvant-text">{res.results.length}</strong> results for{" "}
            <strong className="text-corvant-cyan">"{query}"</strong>
            {res.resolvedSynonymTarget && (
              <span className="ml-2 text-corvant-teal">
                (resolved synonym → {res.resolvedSynonymTarget})
              </span>
            )}
          </p>

          {(
            [
              { title: "Specimens", items: res.byCategory.specimens },
              { title: "Anatomical Systems", items: res.byCategory.systems },
              { title: "Microscopic Hierarchies", items: res.byCategory.microscopic },
            ] as const
          ).map(
            (group) =>
              group.items.length > 0 && (
                <section key={group.title} className="space-y-2.5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
                    {group.title} ({group.items.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex items-center justify-between gap-3 rounded-xl border border-corvant-border bg-corvant-surface/85 p-4 transition-colors hover:border-corvant-cyan/45 hover:bg-corvant-panel"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-corvant-text">
                              {item.title}
                            </div>
                            <div className="truncate text-[11px] text-corvant-muted">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-corvant-muted" />
                      </Link>
                    ))}
                  </div>
                </section>
              )
          )}
        </div>
      )}
    </div>
  );
}
