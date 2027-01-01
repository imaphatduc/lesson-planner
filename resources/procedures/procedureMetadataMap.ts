import type {
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import { PPP_stageGroupMetadataMap, PPP_stageMetadataMap } from "./ppp";

export const procedureMetadataMap: ProcedureMetadataMapInterface<
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
> = {
  PPP: {
    name: "Presentation - Practice - Production",
    stageGroupMetadataMap: PPP_stageGroupMetadataMap,
    stageMetadataMap: PPP_stageMetadataMap,
  },
};
