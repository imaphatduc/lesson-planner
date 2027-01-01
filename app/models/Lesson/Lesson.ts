import type { BookMetadataMapInterface } from "../Book";
import type { ProcedureMetadataMapInterface } from "../Procedure";
import type { LessonMetadataMapInterface } from "./LessonMetadataInterface.type";
import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";
import type { StageMetadataMapInterface } from "../StageMetadataInterface.type";

import { TargetLanguageItem } from "../TargetLanguageItem";
import { Task } from "../Task";

import type { LessonObjectives } from "./LessonObjectives.type";

export class Lesson<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IBookMetadataMapInterface extends BookMetadataMapInterface<ILessonMetadataMapInterface>,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>,
  IProcedureMetadataMapInterface extends ProcedureMetadataMapInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >
> {
  id: string;
  no?: number;
  name: string;
  code: Extract<keyof ILessonMetadataMapInterface, string>;
  /**
   * Book code
   */
  bookCode: Extract<keyof IBookMetadataMapInterface, string>;
  procedureCode: Extract<keyof IProcedureMetadataMapInterface, string>;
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
    bookCode: Extract<keyof IBookMetadataMapInterface, string>;
    procedureCode: Extract<keyof IProcedureMetadataMapInterface, string>;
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
    this.bookCode = lesson.bookCode;
    this.procedureCode = lesson.procedureCode;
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
