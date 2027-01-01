import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";
import type { StageMetadataMapInterface } from "../StageMetadataInterface.type";

export interface ProcedureMetadataInterface<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  name: string;
  stageGroupMetadataMap: IStageGroupMetadataMapInterface;
  stageMetadataMap: IStageMetadataMapInterface;
}

export interface ProcedureMetadataMapInterface<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  [procedureCode: string]: ProcedureMetadataInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >;
}
