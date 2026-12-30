import type { FG_IntroLessonCode } from "../types/FG_IntroLessonCode.type";
import type { FG_IntroLessonField } from "../types/FG_IntroLessonField.type";

export type FG_IntroLessonMetadataMap = Record<
  FG_IntroLessonCode,
  {
    field: FG_IntroLessonField;
    color: string;
  }
>;
