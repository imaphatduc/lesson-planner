import type { BookLessonGroupInterface } from "./BookLessonGroupInterface.type";
import type { BookLessonInterface } from "./BookLessonInterface.type";

export interface BookUnitInterface {
  code: string;
  name: string;
  lessons?: BookLessonInterface[];
  lessonGroups?: BookLessonGroupInterface[];
}
