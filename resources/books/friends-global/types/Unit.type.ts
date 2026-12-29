import type { Lesson } from "./Lesson.type";
import type { FG_LessonCode } from "./FG_lessonMetadataMap";
import type { FG_IntroLessonCode } from "./FG_introLessonMetadataMap";

export type FG_IntroductionUnit = {
  name: "Introduction";
  lessons: {
    [code in FG_IntroLessonCode]: Lesson;
  };
};

export type FG_Unit = {
  name: string;
  lessons: {
    [code in FG_LessonCode]: Lesson;
  };
};
