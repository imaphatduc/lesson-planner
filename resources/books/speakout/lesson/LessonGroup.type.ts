import type { Lesson } from "./Lesson.type";
import type { SPOUT_LessonCode } from "./SPOUT_LessonCode.type";

export type LessonGroup = {
  name: string;
  lessons: {
    [code in SPOUT_LessonCode]?: Lesson;
  };
};
