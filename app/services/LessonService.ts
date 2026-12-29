import type { LessonRepositoryInterface } from "~/ports/repositories";

import type {
  StageMetadataMap,
  StageGroupMetadataMap,
  LessonMetadataMap,
  Lesson,
  LessonObjectives,
} from "~/models";

import { v4 as uuid } from "uuid";

export class LessonService<
  ILessonMetadataMap extends LessonMetadataMap,
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  private lessonRepository: LessonRepositoryInterface<
    ILessonMetadataMap,
    IStageGroupMetadataMap,
    IStageMetadataMap
  >;

  constructor(
    lessonRepository: LessonRepositoryInterface<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >
  ) {
    this.lessonRepository = lessonRepository;
  }

  //
  // (C)REATE
  //

  async addManyLesson(
    lessonMetadataMap: ILessonMetadataMap,
    payload: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >[]
  ) {
    const lessons = await this.lessonRepository.getAll();

    const existingIds = new Set(lessons.map((lesson) => lesson.id));

    const savedLessons = payload.map((savedLesson) => {
      if (existingIds.has(savedLesson.id)) {
        const sameLessonsLabels = lessons.filter((lesson) =>
          this.__areSameLessons(lessonMetadataMap, lesson, savedLesson)
        );

        return {
          ...savedLesson,
          id: uuid(),
          no: sameLessonsLabels.length,
        };
      }

      return savedLesson;
    });

    await this.lessonRepository.addMany(savedLessons);
  }

  async addLesson(
    lessonMetadataMap: ILessonMetadataMap,
    payload: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >
  ) {
    const lessons = await this.lessonRepository.getAll();

    const sameLessons = lessons.filter((lesson) =>
      this.__areSameLessons(lessonMetadataMap, lesson, payload)
    );

    await this.lessonRepository.add({
      ...payload,
      no: sameLessons.length,
    });
  }

  //
  // (R)ETRIEVE
  //

  async getAllLessons() {
    return await this.lessonRepository.getAll();
  }

  async getLessonById(lessonId: string) {
    return await this.lessonRepository.get(lessonId);
  }

  getLessonLabel(
    lessonMetadataMap: ILessonMetadataMap,
    lesson: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >
  ) {
    const lessonMetadata = lessonMetadataMap[lesson.code];

    return `${lesson.grade}-${lesson.book}-${lesson.unit}-${lesson.code}-${lessonMetadata.field}`;
  }

  //
  // (U)PDATE
  //

  async updateLesson(
    lessonId: string,
    payload: Partial<
      Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>
    >
  ) {
    return await this.lessonRepository.update(lessonId, payload);
  }

  async updateCurrentStep(lessonId: string, axis: 1 | -1) {
    const lesson = await this.lessonRepository.get(lessonId);
    if (!lesson) return;

    const newCurrentStep = lesson.currentStep + (axis > 0 ? 1 : -1);

    const updatedLesson = await this.lessonRepository.update(lessonId, {
      currentStep: Math.max(Math.min(newCurrentStep, 2), 0),
    });

    return updatedLesson;
  }

  async updateLessonObjectives(
    lessonId: string,
    objectives: Partial<LessonObjectives>
  ) {
    const lesson = await this.lessonRepository.get(lessonId);
    if (!lesson) return;

    const updatedLesson = await this.lessonRepository.update(lessonId, {
      objectives: {
        ...lesson.objectives,
        ...objectives,
      },
    });

    return updatedLesson;
  }

  //
  // UTILS
  //

  private __areSameLessons(
    lessonMetadataMap: ILessonMetadataMap,
    lessonA: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >,
    lessonB: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >
  ) {
    return (
      this.getLessonLabel(lessonMetadataMap, lessonA) ===
      this.getLessonLabel(lessonMetadataMap, lessonB)
    );
  }
}
