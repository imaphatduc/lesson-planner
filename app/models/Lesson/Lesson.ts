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
  code: Extract<keyof ILessonMetadataMapInterface, string>;
  objectives: LessonObjectives;
  bookCode: Extract<keyof IBookMetadataMapInterface, string>;
  bookLevel: string;
  procedureCode: Extract<keyof IProcedureMetadataMapInterface, string>;
  unitCode: string;
  groupCode?: string;
  image: string;
  targetLanguageItems: TargetLanguageItem[];
  tasks: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>[];
  currentStep: number;

  constructor(lesson: {
    id: string;
    no?: number;
    code: Extract<keyof ILessonMetadataMapInterface, string>;
    objectives: LessonObjectives;
    bookCode: Extract<keyof IBookMetadataMapInterface, string>;
    bookLevel: string;
    procedureCode: Extract<keyof IProcedureMetadataMapInterface, string>;
    unitCode: string;
    groupCode?: string;
    image: string;
    targetLanguageItems: TargetLanguageItem[];
    tasks: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>[];
    currentStep: number;
  }) {
    this.id = lesson.id;
    this.no = lesson.no;
    this.code = lesson.code;
    this.objectives = lesson.objectives;
    this.bookCode = lesson.bookCode;
    this.bookLevel = lesson.bookLevel;
    this.procedureCode = lesson.procedureCode;
    this.unitCode = lesson.unitCode;
    this.groupCode = lesson.groupCode;
    this.image = lesson.image;
    this.targetLanguageItems = lesson.targetLanguageItems;
    this.tasks = lesson.tasks;
    this.currentStep = lesson.currentStep;
  }
}
