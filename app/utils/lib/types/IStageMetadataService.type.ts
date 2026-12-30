import type { StageMetadataService } from "~/services";

import type { stageGroupMetadataMap } from "../data/stageGroupMetadataMap";
import type { stageMetadataMap } from "../data/stageMetadataMap";

export type IStageMetadataService = StageMetadataService<
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
