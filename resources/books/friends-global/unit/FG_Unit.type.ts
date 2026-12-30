import type { FG_LessonCode, Lesson } from "../lesson";

export type FG_Unit = {
  name: string;
  lessons: {
    [code in FG_LessonCode]: Lesson;
  };
};
