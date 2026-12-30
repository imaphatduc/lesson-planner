import type {
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { TargetLanguageItemService } from "~/services";

export type ITargetLanguageItemService = TargetLanguageItemService<
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
