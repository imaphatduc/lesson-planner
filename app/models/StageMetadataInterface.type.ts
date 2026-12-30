import type { StageGroupMetadataMapInterface } from "./StageGroupMetadataInterface.type";

export interface StageMetadataInterface<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface
> {
  groupName: keyof IStageGroupMetadataMapInterface;
}

export interface StageMetadataMapInterface<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface
> {
  [stageName: string]: StageMetadataInterface<IStageGroupMetadataMapInterface>;
}
