import type { BookMetadataService } from "~/services";

import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
} from "~/models";

export type IBookMetadataService = BookMetadataService<
  LessonMetadataMapInterface,
  BookMetadataMapInterface<LessonMetadataMapInterface>
>;
