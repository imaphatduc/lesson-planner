import type { LessonService } from "~/services";

import type {
  lessonMetadataMap,
  stageGroupMetadataMap,
  stageMetadataMap,
} from "../data";

export type ILessonService = LessonService<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
