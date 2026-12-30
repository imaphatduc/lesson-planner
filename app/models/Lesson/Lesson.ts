import type { BookCode } from "../Book";
import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";
import type { StageMetadataMapInterface } from "../StageMetadataInterface.type";

import { TargetLanguageItem } from "../TargetLanguageItem";
import { Task } from "../Task";

import type { LessonMetadataMapInterface } from "./LessonMetadataInterface.type";
import type { LessonObjectives } from "./LessonObjectives.type";

export class Lesson<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  id: string;
  no?: number;
  name: string;
  code: Extract<keyof ILessonMetadataMapInterface, string>;
  /**
   * Book code
   */
  book: BookCode;
  grade: number;
  unit: number;
  unitName: string;
  page: number;
  image: string;
  objectives: LessonObjectives;
  targetLanguageItems: TargetLanguageItem[];
  tasks: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>[];
  currentStep: number;

  constructor(lesson: {
    id: string;
    no?: number;
    name: string;
    code: Extract<keyof ILessonMetadataMapInterface, string>;
    objectives: LessonObjectives;
    book: BookCode;
    grade: number;
    unit: number;
    unitName: string;
    page: number;
    image: string;
    targetLanguageItems: TargetLanguageItem[];
    tasks: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>[];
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
