import type {
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { StageGroupMetadataService } from "~/services";

export type IStageGroupMetadataService = StageGroupMetadataService<
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
