import type { AnatomicalEntity } from "@/types/anatomy";
import { SKELETAL_SPECIMENS } from "./skeletal";
import { MUSCULAR_SPECIMENS } from "./muscular";
import { NERVOUS_SPECIMENS } from "./nervous";
import { CARDIOVASCULAR_SPECIMENS } from "./cardiovascular";
import { RESPIRATORY_SPECIMENS } from "./respiratory";
import { DIGESTIVE_SPECIMENS } from "./digestive";
import { URINARY_SPECIMENS } from "./urinary";
import { ENDOCRINE_SPECIMENS } from "./endocrine";
import { LYMPHATIC_SPECIMENS } from "./lymphatic";
import { REPRODUCTIVE_SPECIMENS } from "./reproductive";
import { INTEGUMENTARY_SPECIMENS } from "./integumentary";
import { EXTENDED_SPECIMENS } from "./extended";

export const ALL_SPECIMENS: AnatomicalEntity[] = [
  ...SKELETAL_SPECIMENS,
  ...MUSCULAR_SPECIMENS,
  ...NERVOUS_SPECIMENS,
  ...CARDIOVASCULAR_SPECIMENS,
  ...RESPIRATORY_SPECIMENS,
  ...DIGESTIVE_SPECIMENS,
  ...URINARY_SPECIMENS,
  ...ENDOCRINE_SPECIMENS,
  ...LYMPHATIC_SPECIMENS,
  ...REPRODUCTIVE_SPECIMENS,
  ...INTEGUMENTARY_SPECIMENS,
  ...EXTENDED_SPECIMENS,
];
