import type { AnatomicalEntity } from "@/types/anatomy";
import { AMYGDALA_SPECIMEN } from "./amygdala";
import { ANKLE_JOINT_SPECIMEN } from "./ankle-joint";
import { APPENDIX_SPECIMEN } from "./appendix";
import { ATLAS_C1_SPECIMEN } from "./atlas-c1";
import { AXIS_C2_SPECIMEN } from "./axis-c2";
import { BICEPS_FEMORIS_SPECIMEN } from "./biceps-femoris";
import { BONE_MARROW_SPECIMEN } from "./bone-marrow";
import { BRACHIAL_ARTERY_SPECIMEN } from "./brachial-artery";
import { BRACHIALIS_SPECIMEN } from "./brachialis";
import { BRACHIORADIALIS_SPECIMEN } from "./brachioradialis";
import { BRAINSTEM_SPECIMEN } from "./brainstem";
import { CALCANEUS_SPECIMEN } from "./calcaneus";
import { CARINA_SPECIMEN } from "./carina";
import { CARTILAGE_HYALINE_SPECIMEN } from "./cartilage-hyaline";
import { CECUM_SPECIMEN } from "./cecum";
import { CEREBELLUM_SPECIMEN } from "./cerebellum";
import { COCCYX_SPECIMEN } from "./coccyx";
import { COMMON_CAROTID_ARTERY_SPECIMEN } from "./common-carotid-artery";
import { CORONARY_ARTERIES_SPECIMEN } from "./coronary-arteries";
import { CORPUS_CALLOSUM_SPECIMEN } from "./corpus-callosum";
import { DUODENUM_SPECIMEN } from "./duodenum";
import { EPIGLOTTIS_SPECIMEN } from "./epiglottis";
import { ETHMOID_BONE_SPECIMEN } from "./ethmoid-bone";
import { EXTERNAL_OBLIQUE_SPECIMEN } from "./external-oblique";
import { FACIAL_NERVE_SPECIMEN } from "./facial-nerve";
import { FEMORAL_ARTERY_SPECIMEN } from "./femoral-artery";
import { FEMORAL_NERVE_SPECIMEN } from "./femoral-nerve";
import { FIBULA_SPECIMEN } from "./fibula";
import { FRONTAL_BONE_SPECIMEN } from "./frontal-bone";
import { GLUTEUS_MAXIMUS_SPECIMEN } from "./gluteus-maximus";
import { GLUTEUS_MEDIUS_SPECIMEN } from "./gluteus-medius";
import { HAIR_FOLLICLE_SPECIMEN } from "./hair-follicle";
import { HEPATIC_PORTAL_VEIN_SPECIMEN } from "./hepatic-portal-vein";
import { HIPPOCAMPUS_SPECIMEN } from "./hippocampus";
import { HYOID_BONE_SPECIMEN } from "./hyoid-bone";
import { HYPOTHALAMUS_SPECIMEN } from "./hypothalamus";
import { ILEUM_SPECIMEN } from "./ileum";
import { ILIOPSOAS_SPECIMEN } from "./iliopsoas";
import { ILIUM_SPECIMEN } from "./ilium";
import { INFERIOR_VENA_CAVA_SPECIMEN } from "./inferior-vena-cava";
import { INFRASPINATUS_SPECIMEN } from "./infraspinatus";
import { INTERNAL_JUGULAR_VEIN_SPECIMEN } from "./internal-jugular-vein";
import { ISCHIUM_SPECIMEN } from "./ischium";
import { ISLETS_OF_LANGERHANS_SPECIMEN } from "./islets-of-langerhans";
import { JEJUNUM_SPECIMEN } from "./jejunum";
import { LARYNX_SPECIMEN } from "./larynx";
import { LATISSIMUS_DORSI_SPECIMEN } from "./latissimus-dorsi";
import { LUMBAR_VERTEBRA_SPECIMEN } from "./lumbar-vertebra";
import { MANDIBLE_SPECIMEN } from "./mandible";
import { MASSETER_SPECIMEN } from "./masseter";
import { MAXILLA_SPECIMEN } from "./maxilla";
import { MEDIAN_NERVE_SPECIMEN } from "./median-nerve";
import { NAIL_UNIT_SPECIMEN } from "./nail-unit";
import { NASAL_CAVITY_SPECIMEN } from "./nasal-cavity";
import { OCCIPITAL_BONE_SPECIMEN } from "./occipital-bone";
import { OPTIC_NERVE_SPECIMEN } from "./optic-nerve";
import { PALATINE_TONSILS_SPECIMEN } from "./palatine-tonsils";
import { PARATHYROID_GLANDS_SPECIMEN } from "./parathyroid-glands";
import { PARIETAL_BONE_SPECIMEN } from "./parietal-bone";
import { PAROTID_GLAND_SPECIMEN } from "./parotid-gland";
import { PHARYNX_SPECIMEN } from "./pharynx";
import { PHRENIC_NERVE_SPECIMEN } from "./phrenic-nerve";
import { PINEAL_GLAND_SPECIMEN } from "./pineal-gland";
import { PLEURA_SPECIMEN } from "./pleura";
import { PUBIS_SPECIMEN } from "./pubis";
import { PULMONARY_ARTERY_SPECIMEN } from "./pulmonary-artery";
import { PULMONARY_VEINS_SPECIMEN } from "./pulmonary-veins";
import { RADIAL_NERVE_SPECIMEN } from "./radial-nerve";
import { RADIUS_SPECIMEN } from "./radius";
import { RECTUM_SPECIMEN } from "./rectum";
import { RECTUS_ABDOMINIS_SPECIMEN } from "./rectus-abdominis";
import { RENAL_CORTEX_SPECIMEN } from "./renal-cortex";
import { SACROILIAC_JOINT_SPECIMEN } from "./sacroiliac-joint";
import { SACRUM_SPECIMEN } from "./sacrum";
import { SARTORIUS_SPECIMEN } from "./sartorius";
import { SCAPHOID_SPECIMEN } from "./scaphoid";
import { SEBACEOUS_GLAND_SPECIMEN } from "./sebaceous-gland";
import { SEMIMEMBRANOSUS_SPECIMEN } from "./semimembranosus";
import { SEMITENDINOSUS_SPECIMEN } from "./semitendinosus";
import { SERRATUS_ANTERIOR_SPECIMEN } from "./serratus-anterior";
import { SOLEUS_SPECIMEN } from "./soleus";
import { SPHENOID_BONE_SPECIMEN } from "./sphenoid-bone";
import { STERNOCLEIDOMASTOID_SPECIMEN } from "./sternocleidomastoid";
import { STERNUM_SPECIMEN } from "./sternum";
import { SUBCLAVIAN_ARTERY_SPECIMEN } from "./subclavian-artery";
import { SUBMANDIBULAR_GLAND_SPECIMEN } from "./submandibular-gland";
import { SUBSCAPULARIS_SPECIMEN } from "./subscapularis";
import { SUPRASPINATUS_SPECIMEN } from "./supraspinatus";
import { SWEAT_GLAND_SPECIMEN } from "./sweat-gland";
import { TALUS_SPECIMEN } from "./talus";
import { TEMPORAL_BONE_SPECIMEN } from "./temporal-bone";
import { TENDON_ACHILLES_SPECIMEN } from "./tendon-achilles";
import { THALAMUS_SPECIMEN } from "./thalamus";
import { THORACIC_DUCT_SPECIMEN } from "./thoracic-duct";
import { TIBIAL_NERVE_SPECIMEN } from "./tibial-nerve";
import { TIBIALIS_ANTERIOR_SPECIMEN } from "./tibialis-anterior";
import { TMJ_JOINT_SPECIMEN } from "./tmj-joint";
import { TONGUE_SPECIMEN } from "./tongue";
import { TRAPEZIUS_SPECIMEN } from "./trapezius";
import { TRICEPS_BRACHII_SPECIMEN } from "./triceps-brachii";
import { TRIGEMINAL_NERVE_SPECIMEN } from "./trigeminal-nerve";
import { ULNA_SPECIMEN } from "./ulna";
import { ULNAR_NERVE_SPECIMEN } from "./ulnar-nerve";
import { URETHRA_SPECIMEN } from "./urethra";
import { WRIST_JOINT_SPECIMEN } from "./wrist-joint";

export const EXTENDED_SPECIMENS: AnatomicalEntity[] = [
  AMYGDALA_SPECIMEN,
  ANKLE_JOINT_SPECIMEN,
  APPENDIX_SPECIMEN,
  ATLAS_C1_SPECIMEN,
  AXIS_C2_SPECIMEN,
  BICEPS_FEMORIS_SPECIMEN,
  BONE_MARROW_SPECIMEN,
  BRACHIAL_ARTERY_SPECIMEN,
  BRACHIALIS_SPECIMEN,
  BRACHIORADIALIS_SPECIMEN,
  BRAINSTEM_SPECIMEN,
  CALCANEUS_SPECIMEN,
  CARINA_SPECIMEN,
  CARTILAGE_HYALINE_SPECIMEN,
  CECUM_SPECIMEN,
  CEREBELLUM_SPECIMEN,
  COCCYX_SPECIMEN,
  COMMON_CAROTID_ARTERY_SPECIMEN,
  CORONARY_ARTERIES_SPECIMEN,
  CORPUS_CALLOSUM_SPECIMEN,
  DUODENUM_SPECIMEN,
  EPIGLOTTIS_SPECIMEN,
  ETHMOID_BONE_SPECIMEN,
  EXTERNAL_OBLIQUE_SPECIMEN,
  FACIAL_NERVE_SPECIMEN,
  FEMORAL_ARTERY_SPECIMEN,
  FEMORAL_NERVE_SPECIMEN,
  FIBULA_SPECIMEN,
  FRONTAL_BONE_SPECIMEN,
  GLUTEUS_MAXIMUS_SPECIMEN,
  GLUTEUS_MEDIUS_SPECIMEN,
  HAIR_FOLLICLE_SPECIMEN,
  HEPATIC_PORTAL_VEIN_SPECIMEN,
  HIPPOCAMPUS_SPECIMEN,
  HYOID_BONE_SPECIMEN,
  HYPOTHALAMUS_SPECIMEN,
  ILEUM_SPECIMEN,
  ILIOPSOAS_SPECIMEN,
  ILIUM_SPECIMEN,
  INFERIOR_VENA_CAVA_SPECIMEN,
  INFRASPINATUS_SPECIMEN,
  INTERNAL_JUGULAR_VEIN_SPECIMEN,
  ISCHIUM_SPECIMEN,
  ISLETS_OF_LANGERHANS_SPECIMEN,
  JEJUNUM_SPECIMEN,
  LARYNX_SPECIMEN,
  LATISSIMUS_DORSI_SPECIMEN,
  LUMBAR_VERTEBRA_SPECIMEN,
  MANDIBLE_SPECIMEN,
  MASSETER_SPECIMEN,
  MAXILLA_SPECIMEN,
  MEDIAN_NERVE_SPECIMEN,
  NAIL_UNIT_SPECIMEN,
  NASAL_CAVITY_SPECIMEN,
  OCCIPITAL_BONE_SPECIMEN,
  OPTIC_NERVE_SPECIMEN,
  PALATINE_TONSILS_SPECIMEN,
  PARATHYROID_GLANDS_SPECIMEN,
  PARIETAL_BONE_SPECIMEN,
  PAROTID_GLAND_SPECIMEN,
  PHARYNX_SPECIMEN,
  PHRENIC_NERVE_SPECIMEN,
  PINEAL_GLAND_SPECIMEN,
  PLEURA_SPECIMEN,
  PUBIS_SPECIMEN,
  PULMONARY_ARTERY_SPECIMEN,
  PULMONARY_VEINS_SPECIMEN,
  RADIAL_NERVE_SPECIMEN,
  RADIUS_SPECIMEN,
  RECTUM_SPECIMEN,
  RECTUS_ABDOMINIS_SPECIMEN,
  RENAL_CORTEX_SPECIMEN,
  SACROILIAC_JOINT_SPECIMEN,
  SACRUM_SPECIMEN,
  SARTORIUS_SPECIMEN,
  SCAPHOID_SPECIMEN,
  SEBACEOUS_GLAND_SPECIMEN,
  SEMIMEMBRANOSUS_SPECIMEN,
  SEMITENDINOSUS_SPECIMEN,
  SERRATUS_ANTERIOR_SPECIMEN,
  SOLEUS_SPECIMEN,
  SPHENOID_BONE_SPECIMEN,
  STERNOCLEIDOMASTOID_SPECIMEN,
  STERNUM_SPECIMEN,
  SUBCLAVIAN_ARTERY_SPECIMEN,
  SUBMANDIBULAR_GLAND_SPECIMEN,
  SUBSCAPULARIS_SPECIMEN,
  SUPRASPINATUS_SPECIMEN,
  SWEAT_GLAND_SPECIMEN,
  TALUS_SPECIMEN,
  TEMPORAL_BONE_SPECIMEN,
  TENDON_ACHILLES_SPECIMEN,
  THALAMUS_SPECIMEN,
  THORACIC_DUCT_SPECIMEN,
  TIBIAL_NERVE_SPECIMEN,
  TIBIALIS_ANTERIOR_SPECIMEN,
  TMJ_JOINT_SPECIMEN,
  TONGUE_SPECIMEN,
  TRAPEZIUS_SPECIMEN,
  TRICEPS_BRACHII_SPECIMEN,
  TRIGEMINAL_NERVE_SPECIMEN,
  ULNA_SPECIMEN,
  ULNAR_NERVE_SPECIMEN,
  URETHRA_SPECIMEN,
  WRIST_JOINT_SPECIMEN,
];
