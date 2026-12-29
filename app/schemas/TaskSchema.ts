interface TaskStageGroup {
  name: string | number | symbol;
}

interface TaskProcedure {
  id: number;
  activities: string;
  content: string;
}

interface TaskStage {
  name: string | number | symbol;
  targetLanguageItemId: number;
  timing: number;
  procedures: TaskProcedure[];
}

export interface TaskSchema {
  id: number;
  instructions: string;
  stageGroups: TaskStageGroup[];
  stages: TaskStage[];
  field?: string;
  audio?: string;
}
