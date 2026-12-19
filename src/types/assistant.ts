import type { AnatomicalSystemId } from "./anatomy";

export interface AssistantContext {
  selectedSpecimenId?: string | null;
  selectedSpecimenName?: string | null;
  activeSystem?: AnatomicalSystemId | null;
  currentRoute?: string;
}

export interface AssistantCitation {
  id: string;
  label: string;
  source: string;
  href?: string;
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  mode?: "deterministic_kb" | "llm_rag";
  citations?: AssistantCitation[];
  relatedSpecimenIds?: string[];
}

export interface AssistantResponse {
  answer: string;
  mode: "deterministic_kb" | "llm_rag";
  providerLabel: string;
  citations: AssistantCitation[];
  relatedSpecimenIds: string[];
  disclaimer: string;
}
