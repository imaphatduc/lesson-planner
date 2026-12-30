import type { FG_IntroLessonCode, Lesson } from "../lesson";

export type FG_IntroductionUnit = {
  name: "Introduction";
  lessons: {
    [code in FG_IntroLessonCode]: Lesson;
  };
};
