import type { LessonService } from "~/services";

import type { lessonMetadataMap } from "./lessonMetadataMap";
import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

export type ILessonService = LessonService<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
