import type { PPPStage } from "~/archive/usePPPProcedures";
import { setStage } from "./setStage";
import type { ActionProps } from "~/archive/LessonContext/LessonContext";

export const editTaskStageTiming =
  (props: ActionProps) =>
  (taskId: number, stageName: PPPStage["name"], timing: number) => {
    setStage(props)(taskId, stageName, (stage) => ({
      ...stage,
      timing,
    }));
  };
