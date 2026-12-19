import { ALL_SPECIMENS } from "@/data/specimens";
import { ANATOMICAL_SYNONYMS } from "@/data/synonyms";
import type { AssetProvenance } from "@/types/anatomy";

export interface ParsedZAnatomyName {
  rawName: string;
  label: string;
  side: "Left" | "Right" | "Midline";
  normalized: string;
}

export const ZANATOMY_PROVENANCE: AssetProvenance = {
  kind: "licensed_dataset",
  source: "Z-Anatomy / BodyParts3D (DBCLS), Univ. of Dundee CAHID, Univ. of Washington",
  license: "CC BY-SA 4.0 (BodyParts3D CC BY-SA 2.1 Japan)",
  notes:
    "2,827+ anatomical meshes exported from Z-Anatomy (Blender) / BodyParts3D. Subject to CC BY-SA 4.0 share-alike attribution.",
  validated: true,
};

export const ZANATOMY_MODEL_URLS = {
  skeletal: "/models/skeletal.glb",
  joints: "/models/joints.glb",
  muscular: "/models/muscular.glb",
  nervous: "/models/nervous.glb",
  cardiovascular: "/models/cardiovascular.glb",
  visceral: "/models/visceral.glb",
  lymphatic: "/models/lymphatic.glb",
} as const;

export type ZAnatomySystemKey = keyof typeof ZANATOMY_MODEL_URLS;

/**
 * Parses a Z-Anatomy mesh name (`extras.za_name` or `mesh.name`) into a readable
 * label, laterality ("Left" / "Right" / "Midline"), and normalized matching key.
 */
export function parseZAnatomyName(rawName: string): ParsedZAnatomyName {
  const cleanedRaw = (rawName || "").trim();
  let side: "Left" | "Right" | "Midline" = "Midline";
  let base = cleanedRaw;

  if (/\.(l|left)$/i.test(base) || /\s+\(l\)$/i.test(base)) {
    side = "Left";
    base = base.replace(/\.(l|left)$/i, "").replace(/\s+\(l\)$/i, "");
  } else if (/\.(r|right)$/i.test(base) || /\s+\(r\)$/i.test(base)) {
    side = "Right";
    base = base.replace(/\.(r|right)$/i, "").replace(/\s+\(r\)$/i, "");
  } else if (/^left\s+/i.test(base)) {
    side = "Left";
    base = base.replace(/^left\s+/i, "");
  } else if (/^right\s+/i.test(base)) {
    side = "Right";
    base = base.replace(/^right\s+/i, "");
  }

  // Strip Blender numeric suffixes like .001 or _001
  base = base.replace(/\.\d{3}$/, "").replace(/_\d{3}$/, "");
  base = base.replace(/_/g, " ").replace(/\s+/g, " ").trim();

  const label = base
    ? base.charAt(0).toUpperCase() + base.slice(1)
    : "Anatomical Structure";

  return {
    rawName: cleanedRaw,
    label,
    side,
    normalized: base.toLowerCase(),
  };
}

// Build fast lookup indexes once
const EXACT_SPECIMEN_MAP = new Map<string, string>();
for (const spec of ALL_SPECIMENS) {
  EXACT_SPECIMEN_MAP.set(spec.id.toLowerCase(), spec.id);
  EXACT_SPECIMEN_MAP.set(spec.canonicalName.toLowerCase(), spec.id);
  if (spec.latinName) {
    EXACT_SPECIMEN_MAP.set(spec.latinName.toLowerCase(), spec.id);
  }
  for (const syn of spec.synonyms) {
    EXACT_SPECIMEN_MAP.set(syn.toLowerCase(), spec.id);
  }
}
for (const [syn, targetId] of Object.entries(ANATOMICAL_SYNONYMS)) {
  if (!EXACT_SPECIMEN_MAP.has(syn.toLowerCase())) {
    EXACT_SPECIMEN_MAP.set(syn.toLowerCase(), targetId);
  }
}

const KEYWORD_PRIORITY: Array<{ pattern: RegExp; specimenId: string }> = [
  { pattern: /\bfemur\b|\bfemoral\b/, specimenId: "femur" },
  { pattern: /\bsciatic nerve\b/, specimenId: "sciatic-nerve" },
  { pattern: /\bvagus nerve\b/, specimenId: "vagus-nerve" },
  { pattern: /\bphrenic nerve\b/, specimenId: "phrenic-nerve" },
  { pattern: /\bmedian nerve\b/, specimenId: "median-nerve" },
  { pattern: /\bulnar nerve\b/, specimenId: "ulnar-nerve" },
  { pattern: /\bradial nerve\b/, specimenId: "radial-nerve" },
  { pattern: /\bfemoral nerve\b/, specimenId: "femoral-nerve" },
  { pattern: /\btibial nerve\b/, specimenId: "tibial-nerve" },
  { pattern: /\bbrachial plexus\b/, specimenId: "brachial-plexus" },
  { pattern: /\boptic nerve\b/, specimenId: "optic-nerve" },
  { pattern: /\btrigeminal\b/, specimenId: "trigeminal-nerve" },
  { pattern: /\bfacial nerve\b/, specimenId: "facial-nerve" },
  { pattern: /\bolfactory\b/, specimenId: "olfactory-nerve" },
  { pattern: /\boculomotor\b/, specimenId: "oculomotor-nerve" },
  { pattern: /\btrochlear\b/, specimenId: "trochlear-nerve" },
  { pattern: /\babducens\b/, specimenId: "abducens-nerve" },
  { pattern: /\bvestibulocochlear\b/, specimenId: "vestibulocochlear-nerve" },
  { pattern: /\bglossopharyngeal\b/, specimenId: "glossopharyngeal-nerve" },
  { pattern: /\baccessory nerve\b/, specimenId: "accessory-nerve" },
  { pattern: /\bhypoglossal\b/, specimenId: "hypoglossal-nerve" },
  { pattern: /\bspinal cord\b/, specimenId: "spinal-cord" },
  { pattern: /\bcerebellum\b/, specimenId: "cerebellum" },
  { pattern: /\bbrainstem\b|\bpons\b|\bmedulla oblongata\b|\bmidbrain\b/, specimenId: "brainstem" },
  { pattern: /\bcerebr|\bgyrus\b|\bfrontal lobe\b|\bparietal lobe\b|\btemporal lobe\b|\boccipital lobe\b/, specimenId: "brain" },
  { pattern: /\bhippocampus\b/, specimenId: "hippocampus" },
  { pattern: /\bamygdala\b/, specimenId: "amygdala" },
  { pattern: /\bthalamus\b/, specimenId: "thalamus" },
  { pattern: /\bhypothalamus\b/, specimenId: "hypothalamus" },
  { pattern: /\bcorpus callosum\b/, specimenId: "corpus-callosum" },
  { pattern: /\bheart\b|\bventricle\b|\batrium\b|\bcoronary sinus\b/, specimenId: "heart" },
  { pattern: /\baorta\b|\baortic arch\b/, specimenId: "aorta" },
  { pattern: /\bsuperior vena cava\b/, specimenId: "superior-vena-cava" },
  { pattern: /\binferior vena cava\b/, specimenId: "inferior-vena-cava" },
  { pattern: /\bcarotid\b/, specimenId: "common-carotid-artery" },
  { pattern: /\bjugular\b/, specimenId: "internal-jugular-vein" },
  { pattern: /\bsubclavian artery\b/, specimenId: "subclavian-artery" },
  { pattern: /\bbrachial artery\b/, specimenId: "brachial-artery" },
  { pattern: /\bradial artery\b/, specimenId: "radial-artery" },
  { pattern: /\bpopliteal artery\b/, specimenId: "popliteal-artery" },
  { pattern: /\bcoronary\b|\binterventricular artery\b|\bcircumflex artery of heart\b/, specimenId: "coronary-arteries" },
  { pattern: /\bpulmonary trunk\b|\bpulmonary artery\b/, specimenId: "pulmonary-artery" },
  { pattern: /\bpulmonary vein\b/, specimenId: "pulmonary-veins" },
  { pattern: /\bportal vein\b/, specimenId: "hepatic-portal-vein" },
  { pattern: /\bsaphenous\b/, specimenId: "great-saphenous-vein" },
  { pattern: /\blung\b|\bpulmonary lobe\b/, specimenId: "lungs" },
  { pattern: /\btrachea\b/, specimenId: "trachea" },
  { pattern: /\bbronch/, specimenId: "bronchial-tree" },
  { pattern: /\blarynx\b|\bthyroid cartilage\b|\bcricoid\b/, specimenId: "larynx" },
  { pattern: /\bepiglottis\b/, specimenId: "epiglottis" },
  { pattern: /\bpharynx\b/, specimenId: "pharynx" },
  { pattern: /\bliver\b|\bhepatic lobe\b/, specimenId: "liver" },
  { pattern: /\bgallbladder\b/, specimenId: "gallbladder" },
  { pattern: /\bstomach\b/, specimenId: "stomach" },
  { pattern: /\bpancreas\b/, specimenId: "pancreas" },
  { pattern: /\bspleen\b/, specimenId: "spleen" },
  { pattern: /\bkidney\b|\brenal\b/, specimenId: "kidney" },
  { pattern: /\bureter\b/, specimenId: "ureter" },
  { pattern: /\bbladder\b/, specimenId: "urinary-bladder" },
  { pattern: /\bthyroid gland\b/, specimenId: "thyroid-gland" },
  { pattern: /\bthymus\b/, specimenId: "thymus" },
  { pattern: /\badrenal\b|\bsuprarenal\b/, specimenId: "adrenal-gland" },
  { pattern: /\besophagus\b|\boesophagus\b/, specimenId: "esophagus" },
  { pattern: /\bduodenum\b/, specimenId: "duodenum" },
  { pattern: /\bjejunum\b/, specimenId: "jejunum" },
  { pattern: /\bileum\b/, specimenId: "ileum" },
  { pattern: /\bcecum\b|\bcaecum\b/, specimenId: "cecum" },
  { pattern: /\bappendix\b/, specimenId: "appendix" },
  { pattern: /\bcolon\b|\blarge intestine\b/, specimenId: "large-intestine" },
  { pattern: /\brectum\b/, specimenId: "rectum" },
  { pattern: /\bsmall intestine\b/, specimenId: "small-intestine" },
  { pattern: /\bskull\b|\bcranium\b/, specimenId: "skull" },
  { pattern: /\bmandible\b/, specimenId: "mandible" },
  { pattern: /\bmaxilla\b/, specimenId: "maxilla" },
  { pattern: /\bfrontal bone\b/, specimenId: "frontal-bone" },
  { pattern: /\bparietal bone\b/, specimenId: "parietal-bone" },
  { pattern: /\btemporal bone\b/, specimenId: "temporal-bone" },
  { pattern: /\boccipital bone\b/, specimenId: "occipital-bone" },
  { pattern: /\bsphenoid\b/, specimenId: "sphenoid-bone" },
  { pattern: /\bethmoid\b/, specimenId: "ethmoid-bone" },
  { pattern: /\bhyoid\b/, specimenId: "hyoid-bone" },
  { pattern: /\bclavicle\b/, specimenId: "clavicle" },
  { pattern: /\bscapula\b/, specimenId: "scapula" },
  { pattern: /\bhumerus\b/, specimenId: "humerus" },
  { pattern: /\bradius\b/, specimenId: "radius" },
  { pattern: /\bulna\b/, specimenId: "ulna" },
  { pattern: /\bpelvis\b|\bhip bone\b|\bcoxal\b/, specimenId: "pelvis" },
  { pattern: /\bilium\b/, specimenId: "ilium" },
  { pattern: /\bischium\b/, specimenId: "ischium" },
  { pattern: /\bpubis\b/, specimenId: "pubis" },
  { pattern: /\bsacrum\b/, specimenId: "sacrum" },
  { pattern: /\bcoccyx\b/, specimenId: "coccyx" },
  { pattern: /\bpatella\b/, specimenId: "patella" },
  { pattern: /\btibia\b/, specimenId: "tibia" },
  { pattern: /\bfibula\b/, specimenId: "fibula" },
  { pattern: /\bcalcaneus\b/, specimenId: "calcaneus" },
  { pattern: /\btalus\b/, specimenId: "talus" },
  { pattern: /\bsternum\b|\bmanubrium\b|\bxiphoid\b/, specimenId: "sternum" },
  { pattern: /\brib\b|\bcostal\b/, specimenId: "rib-cage" },
  { pattern: /\bthoracic vertebra\b/, specimenId: "thoracic-vertebra" },
  { pattern: /\blumbar vertebra\b/, specimenId: "lumbar-vertebra" },
  { pattern: /\bcervical vertebra\b/, specimenId: "cervical-vertebra" },
  { pattern: /\batlas\b/, specimenId: "atlas-c1" },
  { pattern: /\baxis\b/, specimenId: "axis-c2" },
  { pattern: /\bbiceps brachii\b/, specimenId: "biceps-brachii" },
  { pattern: /\btriceps brachii\b/, specimenId: "triceps-brachii" },
  { pattern: /\bdeltoid\b/, specimenId: "deltoid" },
  { pattern: /\bpectoralis major\b/, specimenId: "pectoralis-major" },
  { pattern: /\bpectoralis minor\b/, specimenId: "pectoralis-minor" },
  { pattern: /\blatissimus dorsi\b/, specimenId: "latissimus-dorsi" },
  { pattern: /\btrapezius\b/, specimenId: "trapezius" },
  { pattern: /\bgluteus maximus\b/, specimenId: "gluteus-maximus" },
  { pattern: /\bgluteus medius\b/, specimenId: "gluteus-medius" },
  { pattern: /\bquadriceps\b|\brectus femoris\b|\bvastus\b/, specimenId: "quadriceps-femoris" },
  { pattern: /\bbiceps femoris\b/, specimenId: "biceps-femoris" },
  { pattern: /\bsemitendinosus\b/, specimenId: "semitendinosus" },
  { pattern: /\bsemimembranosus\b/, specimenId: "semimembranosus" },
  { pattern: /\bgastrocnemius\b/, specimenId: "gastrocnemius" },
  { pattern: /\bsoleus\b/, specimenId: "soleus" },
  { pattern: /\bdiaphragm\b/, specimenId: "diaphragm" },
  { pattern: /\bsartorius\b/, specimenId: "sartorius" },
  { pattern: /\biliopsoas\b|\bpsoas major\b|\biliacus\b/, specimenId: "iliopsoas" },
  { pattern: /\brectus abdominis\b/, specimenId: "rectus-abdominis" },
  { pattern: /\bexternal oblique\b/, specimenId: "external-oblique" },
  { pattern: /\btibialis anterior\b/, specimenId: "tibialis-anterior" },
  { pattern: /\bsupraspinatus\b/, specimenId: "supraspinatus" },
  { pattern: /\binfraspinatus\b/, specimenId: "infraspinatus" },
  { pattern: /\bsubscapularis\b/, specimenId: "subscapularis" },
  { pattern: /\bserratus anterior\b/, specimenId: "serratus-anterior" },
  { pattern: /\bsternocleidomastoid\b/, specimenId: "sternocleidomastoid" },
  { pattern: /\bmasseter\b/, specimenId: "masseter" },
  { pattern: /\bbrachialis\b/, specimenId: "brachialis" },
  { pattern: /\bbrachioradialis\b/, specimenId: "brachioradialis" },
  { pattern: /\bknee\b|\bmeniscus\b|\bcruciate\b/, specimenId: "knee-joint" },
  { pattern: /\bhip joint\b|\bacetabular\b|\biliofemoral\b/, specimenId: "hip-joint" },
  { pattern: /\belbow\b|\bannular ligament\b/, specimenId: "elbow-joint" },
  { pattern: /\bshoulder\b|\bglenohumeral\b/, specimenId: "shoulder-joint" },
  { pattern: /\bankle\b|\btalocrural\b/, specimenId: "ankle-joint" },
  { pattern: /\bthoracic duct\b/, specimenId: "thoracic-duct" },
  { pattern: /\blymph node\b/, specimenId: "lymph-node" },
];

export function matchZAnatomyToSpecimenId(rawName: string): string | null {
  const parsed = parseZAnatomyName(rawName);
  const direct = EXACT_SPECIMEN_MAP.get(parsed.normalized);
  if (direct) return direct;

  for (const rule of KEYWORD_PRIORITY) {
    if (rule.pattern.test(parsed.normalized)) {
      return rule.specimenId;
    }
  }
  return null;
}

/**
 * Determine which Z-Anatomy GLB hosts a given CORVANT specimen ID for realistic
 * single-specimen extraction inside `/specimens/[id]`.
 */
export function getZAnatomySystemForSpecimen(
  system: string,
  specimenId: string
): { url: string; searchTerms: string[] } | null {
  const spec = ALL_SPECIMENS.find((s) => s.id === specimenId);
  if (!spec || spec.bodyRegion === "microscopic") return null;

  const map: Record<string, string> = {
    skeletal: ZANATOMY_MODEL_URLS.skeletal,
    muscular: ZANATOMY_MODEL_URLS.muscular,
    nervous: ZANATOMY_MODEL_URLS.nervous,
    cardiovascular: ZANATOMY_MODEL_URLS.cardiovascular,
    respiratory: ZANATOMY_MODEL_URLS.visceral,
    digestive: ZANATOMY_MODEL_URLS.visceral,
    urinary: ZANATOMY_MODEL_URLS.visceral,
    endocrine: ZANATOMY_MODEL_URLS.visceral,
    lymphatic: ZANATOMY_MODEL_URLS.lymphatic,
    reproductive: ZANATOMY_MODEL_URLS.visceral,
  };

  if (specimenId.includes("joint")) {
    return {
      url: ZANATOMY_MODEL_URLS.joints,
      searchTerms: [spec.canonicalName.replace(/\(.*?\)/g, "").trim().toLowerCase(), spec.id.replace("-joint", "")],
    };
  }

  const url = map[system];
  if (!url) return null;

  const primary = spec.canonicalName.replace(/\(.*?\)/g, "").trim().toLowerCase();
  const terms = [primary, ...spec.synonyms.map((s) => s.toLowerCase())].filter(
    (t) => t.length >= 3
  );
  return { url, searchTerms: terms };
}
