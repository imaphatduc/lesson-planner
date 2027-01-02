import type { BookSectionInterface } from "./BookSectionInterface.type";
import type { BookTaskInterface } from "./BookTaskInterface.type";

export interface BookLessonInterface {
  code: string;
  page: number;
  name: string;
  aim?: string;
  sections?: BookSectionInterface[];
  tasks: BookTaskInterface[];
}
