import type { BookSectionInterface } from "./BookSectionInterface.type";

export interface BookLessonInterface {
  code: string;
  page: number;
  name: string;
  aim?: string;
  sections?: BookSectionInterface[];
  numTasks: number;
}
