import type { StageGroupMetadataMap } from "./StageGroupMetadata";

export interface StageMetadata<
  IStageGroupMetadataMap extends StageGroupMetadataMap
> {
  groupName: keyof IStageGroupMetadataMap;
}

export interface StageMetadataMap<
  IStageGroupMetadataMap extends StageGroupMetadataMap
> {
  [stageName: string]: StageMetadata<IStageGroupMetadataMap>;
}
