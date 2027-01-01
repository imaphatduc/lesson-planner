import type { BookLessonInterface } from "./BookLessonInterface.type";

export interface BookLessonGroupInterface {
  code: string;
  name: string;
  lessons: BookLessonInterface[];
}
