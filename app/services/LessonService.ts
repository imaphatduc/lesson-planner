import type { LessonRepositoryInterface } from "~/ports/repositories";

import type {
  StageMetadataMapInterface,
  StageGroupMetadataMapInterface,
  LessonMetadataMapInterface,
  Lesson,
  LessonObjectives,
  BookMetadataMapInterface,
  ProcedureMetadataMapInterface,
} from "~/models";

import { v4 as uuid } from "uuid";

export class LessonService<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IBookMetadataMapInterface extends BookMetadataMapInterface<ILessonMetadataMapInterface>,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>,
  IProcedureMetadataMapInterface extends ProcedureMetadataMapInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >
> {
  private lessonRepository: LessonRepositoryInterface<
    ILessonMetadataMapInterface,
    IBookMetadataMapInterface,
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface,
    IProcedureMetadataMapInterface
  >;

  constructor(
    lessonRepository: LessonRepositoryInterface<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) {
    this.lessonRepository = lessonRepository;
  }

  //
  // (C)REATE
  //

  async addManyLesson(
    bookMetadataMap: IBookMetadataMapInterface,
    payload: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >[]
  ) {
    const lessons = await this.lessonRepository.getAll();

    const existingIds = new Set(lessons.map((lesson) => lesson.id));

    const savedLessons = payload.map((savedLesson) => {
      if (existingIds.has(savedLesson.id)) {
        const sameLessonsLabels = lessons.filter((lesson) => {
          return this.__areSameLessons(bookMetadataMap, lesson, savedLesson);
        });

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
    bookMetadataMap: IBookMetadataMapInterface,
    payload: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) {
    const lessons = await this.lessonRepository.getAll();

    const sameLessons = lessons.filter((lesson) =>
      this.__areSameLessons(bookMetadataMap, lesson, payload)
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
    bookMetadataMap: IBookMetadataMapInterface,
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) {
    const lessonMetadataMap: LessonMetadataMapInterface =
      bookMetadataMap[lesson.bookCode].lessonMetadataMap;
    const lessonMetadata = lessonMetadataMap[lesson.code];

    return `${lesson.grade}-${lesson.bookCode.toString()}-${lesson.unit}-${
      lesson.code
    }-${lessonMetadata.field}`;
  }

  //
  // (U)PDATE
  //

  async updateLesson(
    lessonId: string,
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
    bookMetadataMap: IBookMetadataMapInterface,
    lessonA: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,
    lessonB: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) {
    return (
      this.getLessonLabel(bookMetadataMap, lessonA) ===
      this.getLessonLabel(bookMetadataMap, lessonB)
    );
  }
}
