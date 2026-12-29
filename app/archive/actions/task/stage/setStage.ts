import type { TaskStage } from "~/archive/Task.type";
import { setTask } from "../setTask";
import type { ActionProps } from "~/archive/LessonContext/LessonContext";
import type { PPPStage } from "~/archive/usePPPProcedures";

export const setStage =
  (props: ActionProps) =>
  (
    taskId: number,
    stageName: PPPStage["name"],
    set: (stage: TaskStage) => TaskStage
  ) => {
    setTask(props)(taskId, (task) => {
      return {
        ...task,
        stages: task.stages.map((stage) => {
          if (stage.name === stageName) {
            return set(stage);
          }

          return stage;
        }),
      };
    });
  };
