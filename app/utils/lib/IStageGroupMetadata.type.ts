import type { stageGroupMetadataMap } from "./stageGroupMetadataMap";

export type IStageGroupName = keyof typeof stageGroupMetadataMap;

export type IStageGroupMetadata =
  (typeof stageGroupMetadataMap)[IStageGroupName];
