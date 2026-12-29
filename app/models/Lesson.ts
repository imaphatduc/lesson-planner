import type { StageGroupMetadataMap } from "./StageGroupMetadata";
import type { StageMetadataMap } from "./StageMetadata";

import { TargetLanguageItem } from "./TargetLanguageItem";
import { Task } from "./Task";

export interface LessonMetadata {
  field: string;
  color: string;
}

export interface LessonMetadataMap {
  [code: string]: LessonMetadata;
}

export type LessonObjectives = {
  book: string;
  knowledge: string;
  ability: string;
  behavior: string;
};

export class Lesson<
  ILessonMetadataMap extends LessonMetadataMap,
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  id: string;
  no?: number;
  name: string;
  code: Extract<keyof ILessonMetadataMap, string>;
  book: string;
  grade: number;
  unit: number;
  unitName: string;
  page: number;
  image: string;
  objectives: LessonObjectives;
  targetLanguageItems: TargetLanguageItem[];
  tasks: Task<IStageGroupMetadataMap, IStageMetadataMap>[];
  currentStep: number;

  constructor(lesson: {
    id: string;
    no?: number;
    name: string;
    code: Extract<keyof ILessonMetadataMap, string>;
    objectives: LessonObjectives;
    book: string;
    grade: number;
    unit: number;
    unitName: string;
    page: number;
    image: string;
    targetLanguageItems: TargetLanguageItem[];
    tasks: Task<IStageGroupMetadataMap, IStageMetadataMap>[];
    currentStep: number;
  }) {
    this.id = lesson.id;
    this.no = lesson.no;
    this.name = lesson.name;
    this.code = lesson.code;
    this.objectives = lesson.objectives;
    this.book = lesson.book;
    this.grade = lesson.grade;
    this.unit = lesson.unit;
    this.unitName = lesson.unitName;
    this.page = lesson.page;
    this.image = lesson.image;
    this.targetLanguageItems = lesson.targetLanguageItems;
    this.tasks = lesson.tasks;
    this.currentStep = lesson.currentStep;
  }
}
