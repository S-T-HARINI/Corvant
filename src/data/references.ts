import type { ScientificReference } from "@/types/anatomy";

export const SCIENTIFIC_REFERENCES: Record<string, ScientificReference> = {
  "ta2-fipat": {
    id: "ta2-fipat",
    title: "Terminologia Anatomica (TA2)",
    authorsOrOrganization: "Federative International Programme for Anatomical Terminology (FIPAT)",
    editionOrYear: "2nd Edition, 2019",
    publisher: "FIPAT",
    sectionHint: "International standard anatomical nomenclature",
  },
  "openstax-ap2e": {
    id: "openstax-ap2e",
    title: "Anatomy and Physiology 2e",
    authorsOrOrganization: "J. Gordon Betts, Kelly A. Young, James A. Wise, Eddie Johnson, et al.",
    editionOrYear: "2022",
    publisher: "OpenStax, Rice University",
    sectionHint: "Open-access peer-reviewed textbook (CC BY 4.0)",
    url: "https://openstax.org/details/books/anatomy-and-physiology-2e",
  },
  "grays-42": {
    id: "grays-42",
    title: "Gray's Anatomy: The Anatomical Basis of Clinical Practice",
    authorsOrOrganization: "Susan Standring (Editor-in-Chief)",
    editionOrYear: "42nd Edition, 2020",
    publisher: "Elsevier",
    sectionHint: "Comprehensive macroscopic and regional human anatomy",
  },
  "netters-8": {
    id: "netters-8",
    title: "Netter Atlas of Human Anatomy: Classic Regional Approach",
    authorsOrOrganization: "Frank H. Netter, MD",
    editionOrYear: "8th Edition, 2022",
    publisher: "Elsevier",
    sectionHint: "Regional plates and anatomical relationships",
  },
  "ross-histology-8": {
    id: "ross-histology-8",
    title: "Histology: A Text and Atlas with Correlated Cell and Molecular Biology",
    authorsOrOrganization: "Wojciech Pawlina",
    editionOrYear: "8th Edition, 2018",
    publisher: "Wolters Kluwer",
    sectionHint: "Bone, muscle, nervous, epithelial, and organ histology",
  },
  "guyton-14": {
    id: "guyton-14",
    title: "Guyton and Hall Textbook of Medical Physiology",
    authorsOrOrganization: "John E. Hall & Michael E. Hall",
    editionOrYear: "14th Edition, 2020",
    publisher: "Elsevier",
    sectionHint: "Cardiovascular, respiratory, renal, neural, and muscle physiology",
  },
  "neumann-3": {
    id: "neumann-3",
    title: "Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation",
    authorsOrOrganization: "Donald A. Neumann",
    editionOrYear: "3rd Edition, 2017",
    publisher: "Elsevier",
    sectionHint: "Joint arthrokinematics and muscle-joint biomechanics",
  },
};

export function getReferencesByIds(ids: string[]): ScientificReference[] {
  return ids
    .map((id) => SCIENTIFIC_REFERENCES[id])
    .filter((ref): ref is ScientificReference => Boolean(ref));
}
