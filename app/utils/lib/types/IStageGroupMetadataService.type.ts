import type { StageGroupMetadataService } from "~/services";

import type { stageGroupMetadataMap } from "../data/stageGroupMetadataMap";
import type { stageMetadataMap } from "../data/stageMetadataMap";

export type IStageGroupMetadataService = StageGroupMetadataService<
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
