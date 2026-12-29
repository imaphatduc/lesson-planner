import type { ITask } from "~/utils/lib";

export type ITaskWithStageInStageGroup = {
  stage: ITask["stages"][0];
  task: ITask;
};
