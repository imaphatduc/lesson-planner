import {
  lessonMetadataMap,
  stageGroupMetadataMap,
  stageMetadataMap,
} from "../data";

import { Lesson } from "~/models";

export type ILesson = Lesson<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
