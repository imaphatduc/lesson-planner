import type {
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
  Task,
} from "~/models";

export type ITask = Task<
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>
>;
