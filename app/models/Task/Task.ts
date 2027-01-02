import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";
import type { StageMetadataMapInterface } from "../StageMetadataInterface.type";

import type { TaskStageGroupInterface } from "./TaskStageGroupInterface.type";
import type { TaskStageInterface } from "./TaskStageInterface.type";

export class Task<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  code: string;
  stageGroups: TaskStageGroupInterface<IStageGroupMetadataMapInterface>[];
  stages: TaskStageInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >[];
  field?: string;
  audio?: string;

  constructor(task: {
    code: string;
    stageGroups?: TaskStageGroupInterface<IStageGroupMetadataMapInterface>[];
    stages?: TaskStageInterface<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >[];
    field?: string;
    audio?: string;
  }) {
    this.code = task.code;
    this.stageGroups = task.stageGroups ?? [];
    this.stages = task.stages ?? [];
    this.field = task.field;
    this.audio = task.audio;
  }
}
