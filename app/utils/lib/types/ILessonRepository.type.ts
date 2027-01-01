import type { LessonRepository } from "~/adapters/repositories";

import type {
  BookMetadataInterface,
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

export type ILessonRepository = LessonRepository<
  LessonMetadataMapInterface,
  BookMetadataMapInterface<LessonMetadataMapInterface>,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>,
  ProcedureMetadataMapInterface<
    StageGroupMetadataMapInterface,
    StageMetadataMapInterface<StageGroupMetadataMapInterface>
  >
>;
