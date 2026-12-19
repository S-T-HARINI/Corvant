"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Send, Sparkles, Trash2, BookOpen } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useAssistant } from "@/store/assistant-store";

const QUICK_PROMPTS = [
  "What is the function of the femur?",
  "Which muscles attach to the femur?",
  "What is compact bone?",
  "How does the heart pump blood?",
  "What is the relationship between the lungs and diaphragm?",
];

export function AssistantDrawer() {
  const {
    open,
    closeDrawer,
    context,
    messages,
    sendMessage,
    loading,
    clearMessages,
    pendingQuestion,
    setPendingQuestion,
  } = useAssistant();
  const [input, setInput] = useState("");

  useEffect(() => {
    if (pendingQuestion) {
      setInput(pendingQuestion);
      setPendingQuestion("");
    }
  }, [pendingQuestion, setPendingQuestion]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || loading) return;
    setInput("");
    await sendMessage(q);
  };

  return (
    <Drawer
      open={open}
      onClose={closeDrawer}
      title="CORVANT Anatomy Assistant"
      subtitle="Grounded educational Q&A — non-diagnostic"
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-corvant-border bg-corvant-bg/60 px-4 py-2.5 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="cyan">
              <Sparkles className="h-3 w-3" />
              Deterministic KB / Optional RAG
            </Badge>
            {context.selectedSpecimenName && (
              <Badge variant="teal">Context: {context.selectedSpecimenName}</Badge>
            )}
            {context.activeSystem && !context.selectedSpecimenName && (
              <Badge variant="outline">System: {context.activeSystem}</Badge>
            )}
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearMessages}
              className="inline-flex items-center gap-1 text-corvant-muted hover:text-corvant-text"
            >
              <Trash2 className="h-3 w-3" /> Clear
            </button>
          )}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 corvant-scrollbar">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-corvant-muted">
                Ask questions about anatomical structures, blood supply, innervation,
                tissue organization, muscle attachments, or physiological cycles. Answers
                are grounded exclusively in CORVANT's curated catalogue and standard
                textbook references.
              </p>
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium uppercase tracking-wider text-corvant-muted">
                  Try asking
                </div>
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="block w-full rounded-lg border border-corvant-border bg-corvant-bg/70 px-3 py-2 text-left text-xs text-corvant-text/90 transition-colors hover:border-corvant-cyan/45 hover:text-corvant-cyan"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === "user"
                    ? "ml-8 rounded-xl border border-corvant-cyan/30 bg-corvant-cyan/12 px-3.5 py-2.5 text-xs text-corvant-text"
                    : "mr-4 space-y-2.5 rounded-xl border border-corvant-border bg-corvant-bg/85 px-3.5 py-3 text-xs leading-relaxed text-corvant-text/95"
                }
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>

                {msg.relatedSpecimenIds && msg.relatedSpecimenIds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.relatedSpecimenIds.map((id) => (
                      <Link
                        key={id}
                        href={`/specimens/${id}`}
                        onClick={closeDrawer}
                        className="rounded-full border border-corvant-border bg-corvant-panel px-2.5 py-0.5 text-[10px] text-corvant-cyan hover:border-corvant-cyan/50"
                      >
                        Open {id}
                      </Link>
                    ))}
                  </div>
                )}

                {msg.citations && msg.citations.length > 0 && (
                  <div className="border-t border-corvant-border/70 pt-2">
                    <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-corvant-muted">
                      <BookOpen className="h-3 w-3" /> References
                    </div>
                    <ul className="space-y-0.5 text-[10px] text-corvant-muted">
                      {msg.citations.map((c) => (
                        <li key={c.id}>
                          • {c.label} — {c.source}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}
          {loading && (
            <div className="mr-8 rounded-xl border border-corvant-border bg-corvant-bg/60 px-3.5 py-2.5 text-xs text-corvant-muted animate-pulse">
              Retrieving grounded anatomical data...
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-corvant-border bg-corvant-surface p-3"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any structure or system..."
              aria-label="Ask anatomy assistant"
              className="flex-1 rounded-lg border border-corvant-border bg-corvant-bg px-3 py-2 text-xs text-corvant-text placeholder:text-corvant-muted focus:border-corvant-cyan focus:outline-none"
            />
            <Button type="submit" variant="primary" size="icon" disabled={loading || !input.trim()} aria-label="Send question">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
          <p className="mt-2 text-[10px] text-corvant-muted">
            Educational tool only. Does not provide medical diagnosis or clinical advice.
          </p>
        </form>
      </div>
    </Drawer>
  );
}
