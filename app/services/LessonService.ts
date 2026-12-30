import type { LessonRepositoryInterface } from "~/ports/repositories";

import type {
  StageMetadataMapInterface,
  StageGroupMetadataMapInterface,
  LessonMetadataMapInterface,
  Lesson,
  LessonObjectives,
} from "~/models";

import { v4 as uuid } from "uuid";

export class LessonService<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  private lessonRepository: LessonRepositoryInterface<
    ILessonMetadataMapInterface,
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >;

  constructor(
    lessonRepository: LessonRepositoryInterface<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >
  ) {
    this.lessonRepository = lessonRepository;
  }

  //
  // (C)REATE
  //

  async addManyLesson(
    lessonMetadataMap: ILessonMetadataMapInterface,
    payload: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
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
    lessonMetadataMap: ILessonMetadataMapInterface,
    payload: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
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
    lessonMetadataMap: ILessonMetadataMapInterface,
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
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
      Lesson<
        ILessonMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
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
    lessonMetadataMap: ILessonMetadataMapInterface,
    lessonA: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >,
    lessonB: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >
  ) {
    return (
      this.getLessonLabel(lessonMetadataMap, lessonA) ===
      this.getLessonLabel(lessonMetadataMap, lessonB)
    );
  }
}
