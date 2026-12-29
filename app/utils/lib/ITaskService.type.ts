import type { TaskService } from "~/services";

import type { lessonMetadataMap } from "./lessonMetadataMap";
import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

export type ITaskService = TaskService<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
