import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";

export interface TaskStageGroupInterface<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface
> {
  name: keyof IStageGroupMetadataMapInterface;
  targetLanguageItemId: number;
}
