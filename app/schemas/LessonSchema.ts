import type { TargetLanguageItemSchema } from "./TargetLanguageItemSchema";
import type { TaskSchema } from "./TaskSchema";

export type LessonObjectives = {
  book: string;
  knowledge: string;
  ability: string;
  behavior: string;
};

export interface LessonSchema {
  id: string;
  no?: number;
  name: string;
  code: string;
  objectives: LessonObjectives;
  bookCode: string;
  procedureCode: string;
  grade: number;
  unit: number;
  unitName: string;
  page: number;
  image: string;
  targetLanguageItems: TargetLanguageItemSchema[];
  tasks: TaskSchema[];
  currentStep: number;
}
