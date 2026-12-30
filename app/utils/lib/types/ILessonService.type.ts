import type { LessonService } from "~/services";

import type {
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

export type ILessonService = LessonService<
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
