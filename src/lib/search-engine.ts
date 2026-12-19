import type { AnatomicalEntity, AnatomicalSystemId } from "@/types/anatomy";
import { ALL_SPECIMENS } from "@/data/specimens";
import { ANATOMICAL_SYSTEMS, SYSTEM_MAP } from "@/data/systems";
import { ANATOMICAL_SYNONYMS } from "@/data/synonyms";
import { MICROSCOPIC_CHAINS } from "@/data/microscopic-chains";

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Specimen" | "System" | "Microscopic";
  href: string;
  system?: AnatomicalSystemId;
  colorHex: string;
  score: number;
  matchedTerm?: string;
}

export interface SearchResponse {
  query: string;
  resolvedSynonymTarget?: string;
  results: SearchResultItem[];
  byCategory: {
    specimens: SearchResultItem[];
    systems: SearchResultItem[];
    microscopic: SearchResultItem[];
  };
}

export function searchAnatomy(rawQuery: string, limit = 40): SearchResponse {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return {
      query: "",
      results: [],
      byCategory: { specimens: [], systems: [], microscopic: [] },
    };
  }

  const resolvedSynonymTarget = ANATOMICAL_SYNONYMS[query];
  const tokens = query.split(/\s+/).filter(Boolean);
  const results: SearchResultItem[] = [];

  // Score specimens
  for (const s of ALL_SPECIMENS) {
    let score = 0;
    let matchedTerm: string | undefined;

    const name = s.canonicalName.toLowerCase();
    const latin = (s.latinName ?? "").toLowerCase();
    const region = s.bodyRegion.replace("_", " ").toLowerCase();
    const sysName = SYSTEM_MAP[s.system]?.name.toLowerCase() ?? "";

    if (resolvedSynonymTarget && s.id === resolvedSynonymTarget) {
      score += 120;
      matchedTerm = `synonym: "${query}"`;
    }
    if (name === query) score += 110;
    else if (name.startsWith(query)) score += 75;
    else if (name.includes(query)) score += 55;

    if (latin && latin.includes(query)) {
      score += 50;
      matchedTerm = matchedTerm ?? `scientific: ${s.latinName}`;
    }

    for (const syn of s.synonyms) {
      const sl = syn.toLowerCase();
      if (sl === query) {
        score += 95;
        matchedTerm = `alias: ${syn}`;
      } else if (sl.includes(query)) {
        score += 45;
        matchedTerm = matchedTerm ?? `alias: ${syn}`;
      }
    }

    if (s.classification.toLowerCase().includes(query)) score += 20;
    if (region.includes(query)) score += 22;
    if (sysName.includes(query)) score += 18;
    if (s.description.toLowerCase().includes(query)) score += 12;

    if (tokens.length > 1) {
      const haystack = `${name} ${latin} ${s.synonyms.join(" ")} ${sysName} ${region} ${s.description}`.toLowerCase();
      if (tokens.every((t) => haystack.includes(t))) {
        score += 25;
      }
    }

    if (score > 0) {
      results.push({
        id: s.id,
        title: s.canonicalName,
        subtitle: `${SYSTEM_MAP[s.system]?.shortName ?? s.system} · ${s.classification}`,
        category: "Specimen",
        href: `/specimens/${s.id}`,
        system: s.system,
        colorHex: SYSTEM_MAP[s.system]?.colorHex ?? "#22d3ee",
        score,
        matchedTerm,
      });
    }
  }

  // Score systems
  for (const sys of ANATOMICAL_SYSTEMS) {
    let score = 0;
    const nm = sys.name.toLowerCase();
    if (nm === query || sys.shortName.toLowerCase() === query) score += 100;
    else if (nm.includes(query)) score += 55;
    else if (sys.description.toLowerCase().includes(query)) score += 15;

    if (score > 0) {
      results.push({
        id: `sys-${sys.id}`,
        title: sys.name,
        subtitle: `${sys.majorStructures.slice(0, 3).join(", ")}`,
        category: "System",
        href: `/systems/${sys.slug}`,
        system: sys.id,
        colorHex: sys.colorHex,
        score,
      });
    }
  }

  // Score microscopic chains
  for (const chain of MICROSCOPIC_CHAINS) {
    let score = 0;
    const haystack = `${chain.name} ${chain.summary} ${chain.levels.map((l) => l.title).join(" ")}`.toLowerCase();
    if (chain.name.toLowerCase().includes(query)) score += 60;
    else if (haystack.includes(query)) score += 26;

    if (score > 0) {
      results.push({
        id: `micro-${chain.id}`,
        title: chain.name,
        subtitle: `${chain.levels.length} scale levels`,
        category: "Microscopic",
        href: `/microscopic?chain=${chain.id}`,
        system: chain.system,
        colorHex: chain.colorHex,
        score,
      });
    }
  }

  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  const trimmed = results.slice(0, limit);

  return {
    query: rawQuery,
    resolvedSynonymTarget,
    results: trimmed,
    byCategory: {
      specimens: trimmed.filter((r) => r.category === "Specimen"),
      systems: trimmed.filter((r) => r.category === "System"),
      microscopic: trimmed.filter((r) => r.category === "Microscopic"),
    },
  };
}

export function getSearchSuggestions(query: string): string[] {
  const base = [
    "Femur",
    "Thigh bone",
    "Collarbone",
    "Shoulder blade",
    "Windpipe",
    "Heart",
    "Brain",
    "Osteon",
    "Sarcomere",
    "Kidney",
    "Diaphragm",
    "Neuron",
  ];
  if (!query.trim()) return base.slice(0, 8);
  const res = searchAnatomy(query, 6);
  return res.results.map((r) => r.title);
}

export function getQuickSpecimenMatch(query: string): AnatomicalEntity | undefined {
  const q = query.trim().toLowerCase();
  const syn = ANATOMICAL_SYNONYMS[q];
  if (syn) return ALL_SPECIMENS.find((s) => s.id === syn);
  return ALL_SPECIMENS.find(
    (s) => s.canonicalName.toLowerCase() === q || s.id === q
  );
}
