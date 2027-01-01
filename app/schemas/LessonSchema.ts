import type { TargetLanguageItemSchema } from "./TargetLanguageItemSchema";
import type { TaskSchema } from "./TaskSchema";

export type LessonObjectives = {
  knowledge: string;
  ability: string;
  behavior: string;
};

export interface LessonSchema {
  id: string;
  no?: number;
  code: string;
  objectives: LessonObjectives;
  bookCode: string;
  bookLevel: string;
  procedureCode: string;
  unitCode: string;
  groupCode?: string;
  image: string;
  targetLanguageItems: TargetLanguageItemSchema[];
  tasks: TaskSchema[];
  currentStep: number;
}
