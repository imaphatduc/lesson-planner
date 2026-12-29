import type { StageGroupMetadataService } from "~/services";

import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

export type IStageGroupMetadataService = StageGroupMetadataService<
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
