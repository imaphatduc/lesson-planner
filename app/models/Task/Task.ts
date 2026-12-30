import type { StageGroupMetadataMapInterface } from "../StageGroupMetadataInterface.type";
import type { StageMetadataMapInterface } from "../StageMetadataInterface.type";

import type { TaskStageGroupInterface } from "./TaskStageGroupInterface.type";
import type { TaskStageInterface } from "./TaskStageInterface.type";

export class Task<
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  id: number;
  instructions: string;
  stageGroups: TaskStageGroupInterface<IStageGroupMetadataMapInterface>[];
  stages: TaskStageInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >[];
  field?: string;
  audio?: string;

  constructor(task: {
    id: number;
    instructions: string;
    stageGroups?: TaskStageGroupInterface<IStageGroupMetadataMapInterface>[];
    stages?: TaskStageInterface<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >[];
    field?: string;
    audio?: string;
  }) {
    this.id = task.id;
    this.instructions = task.instructions;
    this.stageGroups = task.stageGroups ?? [];
    this.stages = task.stages ?? [];
    this.field = task.field;
    this.audio = task.audio;
  }
}
