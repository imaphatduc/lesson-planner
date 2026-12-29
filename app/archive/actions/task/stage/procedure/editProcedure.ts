import type { PPPStage } from "~/archive/usePPPProcedures";
import { setProcedure } from "./setProcedure";
import type { ActionProps } from "~/archive/LessonContext/LessonContext";

export const editProcedure =
  (props: ActionProps) =>
  (
    id: number,
    taskId: number,
    stageName: PPPStage["name"],
    activities: string,
    content: string
  ) => {
    setProcedure(props)(taskId, stageName, id, (procedure) => ({
      ...procedure,
      ...(activities.length > 0 ? { activities } : {}),
      ...(content.length > 0 ? { content } : {}),
    }));
  };
