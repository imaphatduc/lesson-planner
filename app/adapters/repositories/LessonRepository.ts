import type {
  LessonSchema,
  TargetLanguageItemSchema,
  TaskSchema,
} from "~/schemas";

import type { LessonRepositoryInterface } from "~/ports/repositories";

import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";
import { Lesson, TargetLanguageItem, Task } from "~/models";
import type { TaskStageInterface, TaskStageGroupInterface } from "~/models";

import type { DatabaseTable } from "../lib";

export class LessonRepository<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IBookMetadataMapInterface extends BookMetadataMapInterface<ILessonMetadataMapInterface>,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>,
  IProcedureMetadataMapInterface extends ProcedureMetadataMapInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >
> implements
    LessonRepositoryInterface<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
{
  lessonTable: DatabaseTable<LessonSchema>;

  constructor(lessonTable: DatabaseTable<LessonSchema>) {
    this.lessonTable = lessonTable;
  }

  subscribe(listener: () => void) {
    return this.lessonTable.subscribe(listener);
  }

  async addMany(
    payload: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >[]
  ) {
    await this.lessonTable.addMany(payload);
    return payload;
  }

  async add(
    payload: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) {
    await this.lessonTable.add(payload);
    const lesson = await this.lessonTable.get(payload.id);
    return this.__buildLesson(lesson!);
  }

  async getAll() {
    const lessons = await this.lessonTable.getAll();
    return lessons.map((lesson) => this.__buildLesson(lesson));
  }

  async get(id: string) {
    const lesson = await this.lessonTable.get(id);

    if (!lesson) {
      alert(`There is no lesson #${id}`);
      return;
    }

    return this.__buildLesson(lesson);
  }

  async update(
    id: string,
    payload: Partial<
      Lesson<
        ILessonMetadataMapInterface,
        IBookMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface,
        IProcedureMetadataMapInterface
      >
    >
  ) {
    await this.lessonTable.update(id, payload);

    const updatedLesson = await this.lessonTable.get(id);

    if (!updatedLesson) {
      alert(`There is no lesson #${id}`);
      return;
    }

    return this.__buildLesson(updatedLesson);
  }

  private __buildLesson(lesson: LessonSchema) {
    return new Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >({
      id: lesson.id,
      name: lesson.name,
      code: lesson.code as Extract<keyof ILessonMetadataMapInterface, string>,
      objectives: lesson.objectives,
      bookCode: lesson.bookCode as Extract<
        keyof IBookMetadataMapInterface,
        string
      >,
      procedureCode: lesson.procedureCode as Extract<
        keyof IProcedureMetadataMapInterface,
        string
      >,
      grade: lesson.grade,
      unit: lesson.unit,
      unitName: lesson.unitName,
      page: lesson.page,
      image: lesson.image,
      targetLanguageItems: lesson.targetLanguageItems.map(
        (targetLanguageItem) =>
          this.__buildTargetLanguageItem(targetLanguageItem)
      ),
      tasks: lesson.tasks.map((task) => this.__buildTask(task)),
      currentStep: lesson.currentStep,
    });
  }

  private __buildTargetLanguageItem(
    targetLanguageItem: TargetLanguageItemSchema
  ) {
    return new TargetLanguageItem({
      id: targetLanguageItem.id,
      name: targetLanguageItem.name,
      current: targetLanguageItem.current ?? false,
    });
  }

  private __buildTask(task: TaskSchema) {
    return new Task<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >({
      id: task.id,
      instructions: task.instructions,
      stageGroups:
        task.stageGroups as TaskStageGroupInterface<IStageGroupMetadataMapInterface>[],
      stages: task.stages as TaskStageInterface<
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >[],
      field: task.field,
      audio: task.audio,
    });
  }
}
