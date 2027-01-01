import type { LessonMetadataMapInterface } from "../Lesson";

export interface BookMetadataInterface<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface
> {
  name: string;
  lessonMetadataMap: ILessonMetadataMapInterface;
}

export interface BookMetadataMapInterface<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface
> {
  [bookCode: string]: BookMetadataInterface<ILessonMetadataMapInterface>;
}
