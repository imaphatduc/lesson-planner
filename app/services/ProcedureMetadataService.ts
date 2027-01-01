import type {
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

export class ProcedureMetadataService<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>,
  IProcedureMetadataMapInterface extends ProcedureMetadataMapInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >
> {
  pickStageGroupMetadataByName(
    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureCode: keyof IProcedureMetadataMapInterface,
    stageGroupName: keyof StageGroupMetadataMapInterface
  ): StageGroupMetadataMapInterface[keyof StageGroupMetadataMapInterface] {
    const stageGroupMetadataMap =
      procedureMetadataMap[procedureCode].stageGroupMetadataMap;

    return stageGroupMetadataMap[stageGroupName];
  }

  pickStageNamesInStageGroup(
    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureCode: keyof IProcedureMetadataMapInterface,
    stageGroupName: keyof StageGroupMetadataMapInterface
  ): string[] {
    const stageMetadataMap =
      procedureMetadataMap[procedureCode].stageMetadataMap;

    const stageNames = Object.keys(stageMetadataMap);

    return stageNames.filter(
      (stageName) => stageMetadataMap[stageName].groupName === stageGroupName
    );
  }

  pickStageMetadataByName(
    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureCode: keyof IProcedureMetadataMapInterface,
    stageName: keyof IStageMetadataMapInterface
  ): IStageMetadataMapInterface[keyof IStageMetadataMapInterface] {
    const stageMetadataMap =
      procedureMetadataMap[procedureCode].stageMetadataMap;

    return stageMetadataMap[stageName];
  }

  pickStageGroupMetadata(
    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureCode: keyof IProcedureMetadataMapInterface,
    stageMetadata: IStageMetadataMapInterface[keyof IStageMetadataMapInterface]
  ): IStageGroupMetadataMapInterface[keyof IStageGroupMetadataMapInterface] {
    const stageGroupMetadataMap =
      procedureMetadataMap[procedureCode].stageGroupMetadataMap;

    const groupName = stageMetadata.groupName;
    return stageGroupMetadataMap[groupName];
  }
}
