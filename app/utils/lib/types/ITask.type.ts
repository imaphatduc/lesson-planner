import type { stageGroupMetadataMap } from "../data/stageGroupMetadataMap";
import type { stageMetadataMap } from "../data/stageMetadataMap";

import type { Task } from "~/models";

export type ITask = Task<typeof stageGroupMetadataMap, typeof stageMetadataMap>;
