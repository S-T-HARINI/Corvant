"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, CornerDownLeft } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { getSearchSuggestions, searchAnatomy } from "@/lib/search-engine";

export function CommandSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const response = useMemo(() => searchAnatomy(query, 10), [query]);
  const suggestions = useMemo(() => getSearchSuggestions(""), []);

  const navigate = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <Modal open={open} onClose={onClose} ariaLabel="Global anatomical search">
      <div className="flex items-center gap-3 border-b border-corvant-border px-4 py-3.5">
        <Search className="h-4 w-4 shrink-0 text-corvant-cyan" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (response.results.length > 0) {
                navigate(response.results[0].href);
              } else if (query.trim()) {
                navigate(`/search?q=${encodeURIComponent(query.trim())}`);
              }
            }
          }}
          placeholder="Search bones, organs, systems, or common names (e.g. thigh bone, windpipe)..."
          className="w-full bg-transparent text-sm text-corvant-text placeholder:text-corvant-muted focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          className="rounded border border-corvant-border px-1.5 py-0.5 text-[10px] text-corvant-muted hover:text-corvant-text"
        >
          ESC
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-3 corvant-scrollbar">
        {!query.trim() ? (
          <div>
            <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-corvant-muted">
              Suggested Queries
            </p>
            <div className="flex flex-wrap gap-2 px-2 pb-2">
              {suggestions.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-corvant-border bg-corvant-bg px-3 py-1 text-xs text-corvant-text/90 transition-colors hover:border-corvant-cyan/50 hover:text-corvant-cyan"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : response.results.length === 0 ? (
          <div className="px-4 py-8 text-center text-xs text-corvant-muted">
            No matching anatomical structures found for "{query}".
          </div>
        ) : (
          <ul className="space-y-1">
            {response.results.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(item.href)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-corvant-panel"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.colorHex }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-corvant-text">
                        {item.title}
                        {item.matchedTerm && (
                          <span className="ml-2 text-[11px] font-normal text-corvant-cyan">
                            ({item.matchedTerm})
                          </span>
                        )}
                      </div>
                      <div className="truncate text-[11px] text-corvant-muted">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-[10px] text-corvant-muted">
                    <span className="rounded border border-corvant-border px-1.5 py-0.5 uppercase">
                      {item.category}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-corvant-border bg-corvant-bg/60 px-4 py-2 text-[11px] text-corvant-muted">
        <span className="inline-flex items-center gap-1">
          <CornerDownLeft className="h-3 w-3" /> Open top result
        </span>
        {query.trim() && (
          <button
            type="button"
            onClick={() => navigate(`/search?q=${encodeURIComponent(query.trim())}`)}
            className="text-corvant-cyan hover:underline"
          >
            View all results →
          </button>
        )}
      </div>
    </Modal>
  );
}
