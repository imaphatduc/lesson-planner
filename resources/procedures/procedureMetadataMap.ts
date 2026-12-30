import { PPP_stageGroupMetadataMap, PPP_stageMetadataMap } from "./ppp";

export const procedureMetadataMap = {
  PPP: {
    name: "Presentation - Practice - Production",
    stageGroupMetadataMap: PPP_stageGroupMetadataMap,
    stageMetadataMap: PPP_stageMetadataMap,
  },
  ESA: {
    name: "Engage - Study - Activate",
  },
} as const;
