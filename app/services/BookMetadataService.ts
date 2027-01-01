import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
} from "~/models";

export class BookMetadataService<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IBookMetadataMapInterface extends BookMetadataMapInterface<ILessonMetadataMapInterface>
> {
  pickLessonMetadataByBookCode(
    bookMetadataMap: IBookMetadataMapInterface,
    bookCode: keyof IBookMetadataMapInterface
  ) {
    const lessonMetadataMap = bookMetadataMap[bookCode].lessonMetadataMap;
    return lessonMetadataMap;
  }

  pickLessonCodesInBookMetadata(
    bookMetadataMap: IBookMetadataMapInterface,
    bookCode: keyof IBookMetadataMapInterface
  ) {
    const lessonMetadataMap = bookMetadataMap[bookCode].lessonMetadataMap;
    const lessonCodes = Object.keys(lessonMetadataMap);
    return lessonCodes;
  }
}
