import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { TaskService } from "~/services";

export type ITaskService = TaskService<
  LessonMetadataMapInterface,
  BookMetadataMapInterface<LessonMetadataMapInterface>,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>,
  ProcedureMetadataMapInterface<
    StageGroupMetadataMapInterface,
    StageMetadataMapInterface<StageGroupMetadataMapInterface>
  >
>;
