import type { FG_IntroLessonCode } from "./FG_IntroLessonCode.type";
import type { FG_IntroLessonField } from "./FG_IntroLessonField.type";

export type FG_IntroLessonMetadataMap = Record<
  FG_IntroLessonCode,
  {
    field: FG_IntroLessonField;
    color: string;
  }
>;
