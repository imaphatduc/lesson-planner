import type { StageGroupMetadataMap } from "./StageGroupMetadata";
import type { StageMetadataMap } from "./StageMetadata";

export interface TaskStageGroup<
  IStageGroupMetadataMap extends StageGroupMetadataMap
> {
  name: keyof IStageGroupMetadataMap;
  targetLanguageItemId: number;
}

export interface TaskProcedure {
  id: number;
  activities: string;
  content: string;
}

export interface TaskStage<
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  name: keyof IStageMetadataMap;
  targetLanguageItemId: number;
  timing: number;
  procedures: TaskProcedure[];
}

export class Task<
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  id: number;
  instructions: string;
  stageGroups: TaskStageGroup<IStageGroupMetadataMap>[];
  stages: TaskStage<IStageGroupMetadataMap, IStageMetadataMap>[];
  field?: string;
  audio?: string;

  constructor(task: {
    id: number;
    instructions: string;
    stageGroups?: TaskStageGroup<IStageGroupMetadataMap>[];
    stages?: TaskStage<IStageGroupMetadataMap, IStageMetadataMap>[];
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
