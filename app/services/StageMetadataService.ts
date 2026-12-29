import type { StageMetadataMap, StageGroupMetadataMap } from "~/models";

export class StageMetadataService<
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  pickStageMetadataByName(
    stageMetadataMap: IStageMetadataMap,
    stageName: keyof IStageMetadataMap
  ): IStageMetadataMap[keyof IStageMetadataMap] {
    return stageMetadataMap[stageName];
  }

  pickStageGroupMetadata(
    stageGroupMetadataMap: IStageGroupMetadataMap,
    stageMetadata: IStageMetadataMap[keyof IStageMetadataMap]
  ): IStageGroupMetadataMap[keyof IStageGroupMetadataMap] {
    const groupName = stageMetadata.groupName;
    return stageGroupMetadataMap[groupName];
  }
}
