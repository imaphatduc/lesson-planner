import type {
  BookMetadataInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { TargetLanguageItemService } from "~/services";

export type ITargetLanguageItemService = TargetLanguageItemService<
  BookMetadataInterface["lessonMetadataMap"],
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
