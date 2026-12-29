import type { Section } from "./Section.type";

export type Lesson = {
  page: number;
  name: string;
  aim: string;
  sections: Section[];
};
