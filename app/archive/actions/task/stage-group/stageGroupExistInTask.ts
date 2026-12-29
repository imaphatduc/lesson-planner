import type { Task } from "~/archive/Task.type";
import type { PPPStageGroup } from "~/archive/usePPPProcedures";

export const stageGroupExistInTask =
  (currentTargetLanguageItemId: number) =>
  (groupName: PPPStageGroup["name"], task: Task) =>
    task.stageGroups.some(
      (group) =>
        group.targetLanguageItemId === currentTargetLanguageItemId &&
        group.name === groupName
    );
