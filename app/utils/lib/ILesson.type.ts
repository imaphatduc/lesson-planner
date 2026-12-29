import type { lessonMetadataMap } from "./lessonMetadataMap";
import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

import type { Lesson } from "~/models";

export type ILesson = Lesson<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
