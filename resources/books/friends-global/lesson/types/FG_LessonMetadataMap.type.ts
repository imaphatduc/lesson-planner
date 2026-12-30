import type { FG_LessonCode } from "./FG_LessonCode.type";
import type { FG_LessonField } from "./FG_LessonField.type";

export type FG_LessonMetadataMap = Record<
  FG_LessonCode,
  {
    field: FG_LessonField;
    color: string;
  }
>;
