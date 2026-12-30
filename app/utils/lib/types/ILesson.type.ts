import {
  Lesson,
  type LessonMetadataMapInterface,
  type StageGroupMetadataMapInterface,
  type StageMetadataMapInterface,
} from "~/models";

export type ILesson = Lesson<
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
