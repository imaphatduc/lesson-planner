import type {
  StageGroupMetadataInterface,
  StageGroupMetadataMapInterface,
} from "./StageGroupMetadataInterface.type";
import type {
  StageMetadataInterface,
  StageMetadataMapInterface,
} from "./StageMetadataInterface.type";
import type {
  TaskStageGroupInterface,
  TaskProcedureInterface,
  TaskStageInterface,
} from "./Task";
import type {
  LessonMetadataInterface,
  LessonMetadataMapInterface,
  LessonObjectives,
} from "./Lesson";
import type {
  BookMetadataInterface,
  BookMetadataMapInterface,
  BookCode,
} from "./Book";

export type {
  StageGroupMetadataInterface,
  StageGroupMetadataMapInterface,
  //
  StageMetadataInterface,
  StageMetadataMapInterface,
  //
  TaskStageGroupInterface,
  TaskProcedureInterface,
  TaskStageInterface,
  //
  LessonMetadataInterface,
  LessonMetadataMapInterface,
  LessonObjectives,
  //
  BookMetadataInterface,
  BookMetadataMapInterface,
  BookCode,
};

import { bookMetadataMap } from "./Book";
import { Lesson } from "./Lesson";
import { TargetLanguageItem } from "./TargetLanguageItem";
import { Task } from "./Task";

export { bookMetadataMap, Lesson, TargetLanguageItem, Task };
