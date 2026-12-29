import type { StageMetadataService } from "~/services";

import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

export type IStageMetadataService = StageMetadataService<
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
