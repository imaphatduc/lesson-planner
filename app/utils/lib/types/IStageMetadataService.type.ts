import type {
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { StageMetadataService } from "~/services";

export type IStageMetadataService = StageMetadataService<
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
