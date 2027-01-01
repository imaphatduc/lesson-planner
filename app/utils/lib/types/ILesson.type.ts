import {
  Lesson,
  type BookMetadataMapInterface,
  type LessonMetadataMapInterface,
  type ProcedureMetadataMapInterface,
  type StageGroupMetadataMapInterface,
  type StageMetadataMapInterface,
} from "~/models";

export type ILesson = Lesson<
  LessonMetadataMapInterface,
  BookMetadataMapInterface<LessonMetadataMapInterface>,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>,
  ProcedureMetadataMapInterface<
    StageGroupMetadataMapInterface,
    StageMetadataMapInterface<StageGroupMetadataMapInterface>
  >
>;
