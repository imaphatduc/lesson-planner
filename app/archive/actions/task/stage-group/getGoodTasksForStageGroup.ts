import type { ActionProps } from "~/archive/LessonContext/LessonContext";
import { currentTargetLanguageItemGoodForTask } from "./currentTargetLanguageItemGoodForTask";

export const getGoodTasksForStageGroup =
  ({ tasks, currentTargetLanguageItemId }: ActionProps) =>
  () => {
    return tasks.filter((task) =>
      currentTargetLanguageItemGoodForTask(currentTargetLanguageItemId)(task)
    );
  };
