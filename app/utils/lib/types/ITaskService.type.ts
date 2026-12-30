import type {
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { TaskService } from "~/services";

export type ITaskService = TaskService<
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
