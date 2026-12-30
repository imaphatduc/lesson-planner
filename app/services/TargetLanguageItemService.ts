import type { LessonService } from "./LessonService";

import type {
  StageMetadataMapInterface,
  StageGroupMetadataMapInterface,
  LessonMetadataMapInterface,
  TargetLanguageItem,
} from "~/models";

export class TargetLanguageItemService<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  lessonService: LessonService<
    ILessonMetadataMapInterface,
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >;

  constructor(
    lessonService: LessonService<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >
  ) {
    this.lessonService = lessonService;
  }

  async addTargetLanguageItem(lessonId: string, payload: TargetLanguageItem) {
    const lesson = await this.lessonService.getLessonById(lessonId);
    if (!lesson) return;

    const updatedLesson = await this.lessonService.updateLesson(lessonId, {
      targetLanguageItems: [
        ...lesson.targetLanguageItems.map((targetLanguageItem) => ({
          ...targetLanguageItem,
          current: false,
        })),
        {
          ...payload,
          current: true,
        },
      ],
    });

    return updatedLesson;
  }

  async chooseTargetLanguageItemAsCurrent(
    lessonId: string,
    targetLanguageItemId: number,
    newName?: string
  ) {
    const payload: Partial<TargetLanguageItem> = newName
      ? {
          name: newName,
          current: true,
        }
      : {
          current: true,
        };

    const updatedLesson = await this.__update(
      lessonId,
      targetLanguageItemId,
      payload,
      {
        current: false,
      }
    );

    return updatedLesson;
  }

  async deleteTargetLanguageItem(
    lessonId: string,
    targetLanguageItemId: number
  ) {
    const lesson = await this.lessonService.getLessonById(lessonId);
    if (!lesson) return;

    const updatedLesson = await this.lessonService.updateLesson(lessonId, {
      targetLanguageItems: lesson.targetLanguageItems
        .filter(
          (targetLanguageItem) => targetLanguageItem.id !== targetLanguageItemId
        )
        .map((targetLanguageItem) => ({
          ...targetLanguageItem,
          current:
            targetLanguageItem.id === lesson.targetLanguageItems.length - 1,
        })),
    });

    return updatedLesson;
  }

  private async __update(
    lessonId: string,
    targetLanguageItemId: number,
    payload: Partial<TargetLanguageItem>,
    othersPayload?: Partial<TargetLanguageItem>
  ) {
    const lesson = await this.lessonService.getLessonById(lessonId);
    if (!lesson) return;

    const updatedLesson = await this.lessonService.updateLesson(lessonId, {
      targetLanguageItems: lesson.targetLanguageItems.map(
        (targetLanguageItem) => {
          if (targetLanguageItem.id === targetLanguageItemId) {
            return {
              ...targetLanguageItem,
              ...payload,
            };
          }

          return {
            ...targetLanguageItem,
            ...othersPayload,
          };
        }
      ),
    });

    return updatedLesson;
  }
}
