import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";
import type { StageMetadataMapInterface } from "../StageMetadataInterface.type";

import type { TaskProcedureInterface } from "./TaskProcedureInterface.type";

export interface TaskStageInterface<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  name: keyof IStageMetadataMapInterface;
  targetLanguageItemId: number;
  timing: number;
  procedures: TaskProcedureInterface[];
}
