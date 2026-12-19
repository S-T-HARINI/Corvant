"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { AssistantContext, AssistantMessage } from "@/types/assistant";
import type { AnatomicalSystemId } from "@/types/anatomy";

interface AssistantStoreValue {
  open: boolean;
  openDrawer: (initialContext?: Partial<AssistantContext>, prefillQuestion?: string) => void;
  closeDrawer: () => void;
  context: AssistantContext;
  updateContext: (ctx: Partial<AssistantContext>) => void;
  messages: AssistantMessage[];
  sendMessage: (question: string) => Promise<void>;
  loading: boolean;
  clearMessages: () => void;
  pendingQuestion: string;
  setPendingQuestion: (q: string) => void;
}

const AssistantCtx = createContext<AssistantStoreValue | null>(null);

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState("");
  const [context, setContext] = useState<AssistantContext>({});
  const [messages, setMessages] = useState<AssistantMessage[]>([]);

  const updateContext = useCallback((ctx: Partial<AssistantContext>) => {
    setContext((prev) => ({ ...prev, ...ctx }));
  }, []);

  const sendMessage = useCallback(
    async (question: string) => {
      const trimmed = question.trim();
      if (!trimmed) return;

      const userMsg: AssistantMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setPendingQuestion("");
      setLoading(true);

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: trimmed, context }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = (await res.json()) as {
          answer: string;
          mode: "deterministic_kb" | "llm_rag";
          citations: AssistantMessage["citations"];
          relatedSpecimenIds: string[];
        };

        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.answer,
            timestamp: new Date().toISOString(),
            mode: data.mode,
            citations: data.citations,
            relatedSpecimenIds: data.relatedSpecimenIds,
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "assistant",
            content:
              "Unable to reach the assistant endpoint right now. Please retry in a moment or inspect specimens directly in `/specimens`.",
            timestamp: new Date().toISOString(),
            mode: "deterministic_kb",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [context]
  );

  const openDrawer = useCallback(
    (initialContext?: Partial<AssistantContext>, prefillQuestion?: string) => {
      if (initialContext) {
        setContext((prev) => ({ ...prev, ...initialContext }));
      }
      if (prefillQuestion) {
        setPendingQuestion(prefillQuestion);
      }
      setOpen(true);
    },
    []
  );

  const closeDrawer = useCallback(() => setOpen(false), []);
  const clearMessages = useCallback(() => setMessages([]), []);

  const value = useMemo<AssistantStoreValue>(
    () => ({
      open,
      openDrawer,
      closeDrawer,
      context,
      updateContext,
      messages,
      sendMessage,
      loading,
      clearMessages,
      pendingQuestion,
      setPendingQuestion,
    }),
    [
      open,
      openDrawer,
      closeDrawer,
      context,
      updateContext,
      messages,
      sendMessage,
      loading,
      clearMessages,
      pendingQuestion,
    ]
  );

  return <AssistantCtx.Provider value={value}>{children}</AssistantCtx.Provider>;
}

export function useAssistant() {
  const ctx = useContext(AssistantCtx);
  if (!ctx) {
    throw new Error("useAssistant must be used within AssistantProvider");
  }
  return ctx;
}

export type { AnatomicalSystemId };
