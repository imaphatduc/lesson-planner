import type {
  StageMetadataMapInterface,
  StageGroupMetadataMapInterface,
} from "~/models";

export class StageMetadataService<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  pickStageMetadataByName(
    stageMetadataMap: IStageMetadataMapInterface,
    stageName: keyof IStageMetadataMapInterface
  ): IStageMetadataMapInterface[keyof IStageMetadataMapInterface] {
    return stageMetadataMap[stageName];
  }

  pickStageGroupMetadata(
    stageGroupMetadataMap: IStageGroupMetadataMapInterface,
    stageMetadata: IStageMetadataMapInterface[keyof IStageMetadataMapInterface]
  ): IStageGroupMetadataMapInterface[keyof IStageGroupMetadataMapInterface] {
    const groupName = stageMetadata.groupName;
    return stageGroupMetadataMap[groupName];
  }
}
