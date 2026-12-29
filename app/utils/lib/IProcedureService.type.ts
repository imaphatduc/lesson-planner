import type { ProcedureService } from "~/services";

import type { lessonMetadataMap } from "./lessonMetadataMap";
import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

export type IProcedureService = ProcedureService<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
