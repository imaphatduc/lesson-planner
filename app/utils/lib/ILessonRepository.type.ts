import type { LessonRepository } from "~/adapters/repositories";

import type { lessonMetadataMap } from "./lessonMetadataMap";
import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

export type ILessonRepository = LessonRepository<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
