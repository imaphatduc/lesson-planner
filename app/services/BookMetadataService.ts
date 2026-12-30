import type { BookMetadataMapInterface } from "~/models/Book";

export class BookMetadataService {
  pickLessonMetadataByBookCode(
    bookMetadataMap: BookMetadataMapInterface,
    bookCode: keyof BookMetadataMapInterface
  ) {
    const lessonMetadataMap = bookMetadataMap[bookCode].lessonMetadataMap;
    return lessonMetadataMap;
  }

  pickLessonCodesInBookMetadata(
    bookMetadataMap: BookMetadataMapInterface,
    bookCode: keyof BookMetadataMapInterface
  ) {
    const lessonMetadataMap = bookMetadataMap[bookCode].lessonMetadataMap;
    const lessonCodes = Object.keys(lessonMetadataMap);
    return lessonCodes;
  }
}
