import type {
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

export class StageGroupMetadataService<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  pickStageGroupMetadataByName(
    stageGroupMetadataMap: IStageGroupMetadataMapInterface,
    stageGroupName: keyof IStageGroupMetadataMapInterface
  ): IStageGroupMetadataMapInterface[keyof IStageGroupMetadataMapInterface] {
    return stageGroupMetadataMap[stageGroupName];
  }

  pickStageNamesInStageGroup(
    stageMetadataMap: IStageMetadataMapInterface,
    stageGroupName: keyof IStageGroupMetadataMapInterface
  ): Array<keyof IStageMetadataMapInterface> {
    const stageNames = Object.keys(stageMetadataMap) as Array<
      keyof IStageMetadataMapInterface
    >;

    return stageNames.filter(
      (stageName) => stageMetadataMap[stageName].groupName === stageGroupName
    );
  }
}
