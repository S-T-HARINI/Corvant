import type { AssistantCitation, AssistantContext, AssistantResponse } from "@/types/assistant";
import { getSpecimenById, getSpecimensBySystem } from "./anatomy-registry";
import { getRelationshipsForSpecimen } from "./knowledge-graph";
import { searchAnatomy } from "./search-engine";
import { getReferencesByIds } from "@/data/references";
import { FEMUR_HIERARCHY } from "@/data/femur-hierarchy";

export const EDUCATIONAL_DISCLAIMER =
  "Educational information only — grounded in CORVANT's curated anatomical catalogue. Not a medical diagnosis or clinical advice.";

/**
 * Deterministic retrieval engine grounded exclusively in CORVANT's verified catalogue,
 * relationships, references, and femur hierarchy. Never invents citations.
 */
export function answerWithDeterministicKB(
  question: string,
  context: AssistantContext = {}
): AssistantResponse {
  const q = question.trim();
  const ql = q.toLowerCase();

  const citations: AssistantCitation[] = [];
  const relatedSpecimenIds = new Set<string>();
  const addRefCitations = (refIds: string[], labelPrefix?: string) => {
    for (const ref of getReferencesByIds(refIds)) {
      if (!citations.some((c) => c.id === ref.id)) {
        citations.push({
          id: ref.id,
          label: labelPrefix ? `${labelPrefix} — ${ref.title}` : ref.title,
          source: `${ref.authorsOrOrganization} (${ref.editionOrYear})`,
          href: ref.url,
        });
      }
    }
  };

  // Detect referenced specimen from question or active context
  const searchRes = searchAnatomy(q, 5);
  let primarySpecimen = context.selectedSpecimenId
    ? getSpecimenById(context.selectedSpecimenId)
    : undefined;

  // Prefer explicit specimen mentioned in the question itself
  for (const item of searchRes.byCategory.specimens) {
    const candidate = getSpecimenById(item.id);
    if (!candidate) continue;
    const nameHit = ql.includes(candidate.canonicalName.toLowerCase());
    const synHit = candidate.synonyms.some((syn) => ql.includes(syn.toLowerCase()));
    if (nameHit || synHit || searchRes.resolvedSynonymTarget === candidate.id) {
      primarySpecimen = candidate;
      break;
    }
  }

  // Handle specific canonical educational questions cleanly
  if (ql.includes("compact bone") || ql.includes("cortical bone")) {
    const osteon = getSpecimenById("osteon");
    const femur = getSpecimenById("femur");
    if (osteon) relatedSpecimenIds.add(osteon.id);
    if (femur) relatedSpecimenIds.add(femur.id);
    addRefCitations(["ross-histology-8", "openstax-ap2e"]);
    const level5 = FEMUR_HIERARCHY.find((l) => l.level === 5);
    return {
      answer: `**Compact (cortical) bone** forms the dense outer shell of long bones such as the femur and accounts for roughly 80% of adult skeletal mass with low porosity (~5–10%).\n\nIt is organized microscopically into tightly packed cylindrical **osteons (Haversian systems)**: concentric mineralized lamellae arranged around a central vascular Haversian canal.\n\n${level5?.summary ?? ""}\n\nExplore the full Femur 8-level cutaway and osteon model at \`/specimens/femur\`.`,
      mode: "deterministic_kb",
      providerLabel: "CORVANT Knowledge Base (Deterministic)",
      citations,
      relatedSpecimenIds: Array.from(relatedSpecimenIds),
      disclaimer: EDUCATIONAL_DISCLAIMER,
    };
  }

  if ((ql.includes("lung") && ql.includes("diaphragm")) || ql.includes("how do we breathe")) {
    relatedSpecimenIds.add("lungs");
    relatedSpecimenIds.add("diaphragm");
    addRefCitations(["openstax-ap2e", "guyton-14"]);
    return {
      answer: `**Relationship between the Lungs and Diaphragm**\n\nThe dome-shaped **diaphragm** forms the muscular floor of the thoracic cavity directly beneath both **lungs**.\n\n- **Inspiration**: The phrenic nerves (C3–C5) stimulate the diaphragm to contract and flatten downward while intercostal muscles elevate the rib cage. Thoracic volume expands, lowering intrathoracic pressure below atmospheric pressure so air flows into the alveoli.\n- **Passive Expiration**: The diaphragm relaxes upward and elastic recoil of the lungs gently pushes air back out.\n\nYou can watch this cycle in motion inside the **Physiology Laboratory** (\`/labs/physiology\`).`,
      mode: "deterministic_kb",
      providerLabel: "CORVANT Knowledge Base (Deterministic)",
      citations,
      relatedSpecimenIds: Array.from(relatedSpecimenIds),
      disclaimer: EDUCATIONAL_DISCLAIMER,
    };
  }

  if (ql.includes("heart") && (ql.includes("pump") || ql.includes("cycle") || ql.includes("blood"))) {
    const heart = getSpecimenById("heart");
    relatedSpecimenIds.add("heart");
    relatedSpecimenIds.add("aorta");
    relatedSpecimenIds.add("lungs");
    addRefCitations(["openstax-ap2e", "guyton-14"]);
    return {
      answer: `**How the Heart Pumps Blood**\n\n${heart?.description ?? ""}\n\n1. **Atrial Systole**: Both atria contract to finish filling the ventricles through open AV valves (tricuspid and mitral).\n2. **Ventricular Systole**: Ventricles contract forcefully; AV valves snap shut (S1 sound), opening the pulmonary and aortic semilunar valves to eject blood to the lungs (right side) and systemic aorta (left side).\n3. **Ventricular Diastole**: Ventricles relax, semilunar valves close (S2 sound), and passive refilling begins again.\n\nTry the animated **Cardiac Cycle** in \`/labs/physiology\`.`,
      mode: "deterministic_kb",
      providerLabel: "CORVANT Knowledge Base (Deterministic)",
      citations,
      relatedSpecimenIds: Array.from(relatedSpecimenIds),
      disclaimer: EDUCATIONAL_DISCLAIMER,
    };
  }

  if (primarySpecimen) {
    relatedSpecimenIds.add(primarySpecimen.id);
    const rels = getRelationshipsForSpecimen(primarySpecimen.id);
    for (const r of rels.slice(0, 5)) {
      relatedSpecimenIds.add(r.otherSpecimenId);
    }
    addRefCitations(primarySpecimen.referenceIds, primarySpecimen.canonicalName);

    const attaches = rels.filter(
      (r) =>
        r.relationship.type === "attaches_to" ||
        r.relationship.type === "articulates_with"
    );

    const sections: string[] = [
      `**${primarySpecimen.canonicalName}**${primarySpecimen.latinName ? ` (*${primarySpecimen.latinName}*)` : ""} — ${primarySpecimen.classification}`,
    ];

    if (ql.includes("muscle") || ql.includes("attach") || ql.includes("articulate")) {
      if (attaches.length > 0) {
        sections.push(
          `Known attachments and articulations in CORVANT:\n${attaches
            .map((a) => `- **${a.otherName}**: ${a.relationship.label}`)
            .join("\n")}`
        );
      } else {
        sections.push(primarySpecimen.description);
      }
    } else if (ql.includes("blood") || ql.includes("arter") || ql.includes("supply")) {
      sections.push(
        `**Blood Supply**: ${primarySpecimen.bloodSupply ?? "No direct gross blood supply recorded for this structure (e.g., subcellular/microscopic unit)."}`
      );
    } else if (ql.includes("nerve") || ql.includes("innervat")) {
      sections.push(
        `**Innervation**: ${primarySpecimen.innervation ?? "No direct gross innervation recorded for this structure."}`
      );
    } else if (ql.includes("tissue") || ql.includes("compos")) {
      sections.push(`**Structural Composition**: ${primarySpecimen.structuralComposition}`);
      sections.push(`**Tissues**: ${primarySpecimen.relevantTissues.join(", ")}.`);
    } else {
      sections.push(`**Location**: ${primarySpecimen.location}`);
      sections.push(`**Biological Function**: ${primarySpecimen.biologicalFunction}`);
      if (primarySpecimen.bloodSupply) {
        sections.push(`**Blood Supply**: ${primarySpecimen.bloodSupply}`);
      }
      if (primarySpecimen.innervation) {
        sections.push(`**Innervation**: ${primarySpecimen.innervation}`);
      }
      if (rels.length > 0) {
        sections.push(
          `**Key Relationships**: ${rels
            .slice(0, 4)
            .map((r) => `${r.otherName} (${r.relationship.type.replace("_", " ")})`)
            .join(", ")}.`
        );
      }
    }

    return {
      answer: sections.join("\n\n"),
      mode: "deterministic_kb",
      providerLabel: "CORVANT Knowledge Base (Deterministic)",
      citations,
      relatedSpecimenIds: Array.from(relatedSpecimenIds),
      disclaimer: EDUCATIONAL_DISCLAIMER,
    };
  }

  // Fallback by active system if available
  if (context.activeSystem) {
    const sysSpecs = getSpecimensBySystem(context.activeSystem).slice(0, 5);
    sysSpecs.forEach((s) => relatedSpecimenIds.add(s.id));
    addRefCitations(["ta2-fipat", "openstax-ap2e"]);
    return {
      answer: `I'm currently grounded in the **${context.activeSystem}** system. Supported specimens include: ${sysSpecs
        .map((s) => `**${s.canonicalName}**`)
        .join(", ")}.\n\nTry asking about a specific structure's function, blood supply, innervation, tissues, or muscle attachments.`,
      mode: "deterministic_kb",
      providerLabel: "CORVANT Knowledge Base (Deterministic)",
      citations,
      relatedSpecimenIds: Array.from(relatedSpecimenIds),
      disclaimer: EDUCATIONAL_DISCLAIMER,
    };
  }

  addRefCitations(["ta2-fipat", "openstax-ap2e"]);
  return {
    answer: `I am running in **CORVANT Deterministic Knowledge-Base Mode** (no external AI API key configured). I answer questions grounded directly in our verified anatomical catalogue.\n\nTry asking:\n- "What is the function of the femur?"\n- "Which muscles attach to the femur?"\n- "What is compact bone?"\n- "How does the heart pump blood?"\n- "What is the relationship between the lungs and diaphragm?"`,
    mode: "deterministic_kb",
    providerLabel: "CORVANT Knowledge Base (Deterministic)",
    citations,
    relatedSpecimenIds: ["femur", "heart", "brain", "lungs", "osteon"],
    disclaimer: EDUCATIONAL_DISCLAIMER,
  };
}

/**
 * Optional server-side RAG wrapper. Falls back cleanly to deterministic KB
 * when OPENAI_API_KEY / GEMINI_API_KEY are unset or if provider call fails.
 */
export async function generateAssistantResponse(
  question: string,
  context: AssistantContext = {}
): Promise<AssistantResponse> {
  const deterministic = answerWithDeterministicKB(question, context);

  // Only invoke external LLM when explicitly configured on server
  const openAiKey = process.env.OPENAI_API_KEY;
  if (!openAiKey) {
    return deterministic;
  }

  try {
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const systemPrompt = [
      "You are the CORVANT educational anatomy assistant.",
      "Answer strictly using grounded anatomical facts provided below. Never invent citations, DOIs, or clinical diagnoses.",
      "Always remain educational and concise.",
      `Grounded context:\n${deterministic.answer}`,
    ].join("\n\n");

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 450,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question.slice(0, 800) },
        ],
      }),
    });

    if (!res.ok) {
      return deterministic;
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) return deterministic;

    return {
      ...deterministic,
      answer: content,
      mode: "llm_rag",
      providerLabel: `RAG (${model})`,
    };
  } catch {
    return deterministic;
  }
}
