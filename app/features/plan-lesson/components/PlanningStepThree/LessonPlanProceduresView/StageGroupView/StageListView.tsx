import { use } from "react";

//

import { LessonContext } from "~/contexts";

import type { IStageName, ITargetLanguageItem } from "~/utils/lib";

import type { ITaskWithStageInStageGroup } from "../../../../types";

import { StageView } from "./StageView";

interface Props {
  targetLanguageItem?: ITargetLanguageItem;
  stageGroupColor: string;
  stageNames: IStageName[];
  uniqueTasksWithStage: ITaskWithStageInStageGroup[];
}

const StageListView = ({
  targetLanguageItem,
  stageGroupColor,
  stageNames,
  uniqueTasksWithStage,
}: Props) => {
  const { lesson, currentTargetLanguageItem, taskService } = use(LessonContext);

  const targetLanguageItemId =
    targetLanguageItem?.id ?? currentTargetLanguageItem?.id;

  return (
    <>
      {stageNames.map((stageName) => {
        const tasksWithStage = taskService
          .pickAllTasksInStage(lesson, targetLanguageItemId, stageName)
          .flatMap((task) => {
            const stage = task.stages.find(
              (taskStage) =>
                taskStage.name === stageName &&
                taskStage.targetLanguageItemId === targetLanguageItemId
            );

            return stage ? [{ task, stage }] : [];
          });

        return (
          <StageView
            key={stageName}
            stageGroupColor={stageGroupColor}
            stageName={stageName}
            tasksWithStage={tasksWithStage}
            uniqueTasksWithStageInStageGroup={uniqueTasksWithStage}
          />
        );
      })}
    </>
  );
};

export default StageListView;
