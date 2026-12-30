import type { TargetLanguageItemService } from "~/services";

import type { lessonMetadataMap } from "../data/lessonMetadataMap";
import type { stageGroupMetadataMap } from "../data/stageGroupMetadataMap";
import type { stageMetadataMap } from "../data/stageMetadataMap";

export type ITargetLanguageItemService = TargetLanguageItemService<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
