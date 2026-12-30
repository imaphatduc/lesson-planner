import type { FG_Section } from "../../section";

export type FG_Lesson = {
  page: number;
  name: string;
  aim: string;
  sections: FG_Section[];
};
