import type { LessonRepository } from "~/adapters/repositories";

import type {
  lessonMetadataMap,
  stageGroupMetadataMap,
  stageMetadataMap,
} from "../data";

export type ILessonRepository = LessonRepository<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
