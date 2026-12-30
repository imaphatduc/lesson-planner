import type { stageGroupMetadataMap } from "../data";

export type IStageGroupName = keyof typeof stageGroupMetadataMap;

export type IStageGroupMetadata =
  (typeof stageGroupMetadataMap)[IStageGroupName];
