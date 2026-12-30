import type { TaskService } from "~/services";

import type { lessonMetadataMap } from "../data/lessonMetadataMap";
import type { stageGroupMetadataMap } from "../data/stageGroupMetadataMap";
import type { stageMetadataMap } from "../data/stageMetadataMap";

export type ITaskService = TaskService<
  typeof lessonMetadataMap,
  typeof stageGroupMetadataMap,
  typeof stageMetadataMap
>;
