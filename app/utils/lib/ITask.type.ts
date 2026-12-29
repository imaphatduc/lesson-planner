import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";
import type { stageMetadataMap } from "./stageMetadataMap";

import type { Task } from "~/models";

export type ITask = Task<typeof stageGroupMetadataMap, typeof stageMetadataMap>;
