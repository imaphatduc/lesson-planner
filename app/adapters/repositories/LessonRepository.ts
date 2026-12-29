import type {
  LessonSchema,
  TargetLanguageItemSchema,
  TaskSchema,
} from "~/schemas";

import type { LessonRepositoryInterface } from "~/ports/repositories";

import type {
  LessonMetadataMap,
  StageGroupMetadataMap,
  StageMetadataMap,
} from "~/models";
import { Lesson, TargetLanguageItem, Task } from "~/models";
import type { TaskStage, TaskStageGroup } from "~/models";

import type { DatabaseTable } from "../lib";

export class LessonRepository<
  ILessonMetadataMap extends LessonMetadataMap,
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> implements
    LessonRepositoryInterface<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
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
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >[]
  ) {
    await this.lessonTable.addMany(payload);
    return payload;
  }

  async add(
    payload: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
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
      Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>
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
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >({
      id: lesson.id,
      name: lesson.name,
      code: lesson.code as Extract<keyof ILessonMetadataMap, string>,
      objectives: lesson.objectives,
      book: lesson.book,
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
    return new Task<IStageGroupMetadataMap, IStageMetadataMap>({
      id: task.id,
      instructions: task.instructions,
      stageGroups: task.stageGroups as TaskStageGroup<IStageGroupMetadataMap>[],
      stages: task.stages as TaskStage<
        IStageGroupMetadataMap,
        IStageMetadataMap
      >[],
      field: task.field,
      audio: task.audio,
    });
  }
}
