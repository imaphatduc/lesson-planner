import type { LessonService } from "~/services";

import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

export type ILessonService = LessonService<
  LessonMetadataMapInterface,
  BookMetadataMapInterface<LessonMetadataMapInterface>,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>,
  ProcedureMetadataMapInterface<
    StageGroupMetadataMapInterface,
    StageMetadataMapInterface<StageGroupMetadataMapInterface>
  >
>;
