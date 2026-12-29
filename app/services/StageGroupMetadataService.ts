import type { StageGroupMetadataMap, StageMetadataMap } from "~/models";

export class StageGroupMetadataService<
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  pickStageGroupMetadataByName(
    stageGroupMetadataMap: IStageGroupMetadataMap,
    stageGroupName: keyof IStageGroupMetadataMap
  ): IStageGroupMetadataMap[keyof IStageGroupMetadataMap] {
    return stageGroupMetadataMap[stageGroupName];
  }

  pickStageNamesInStageGroup(
    stageMetadataMap: IStageMetadataMap,
    stageGroupName: keyof IStageGroupMetadataMap
  ): Array<keyof IStageMetadataMap> {
    const stageNames = Object.keys(stageMetadataMap) as Array<
      keyof IStageMetadataMap
    >;

    return stageNames.filter(
      (stageName) => stageMetadataMap[stageName].groupName === stageGroupName
    );
  }
}
