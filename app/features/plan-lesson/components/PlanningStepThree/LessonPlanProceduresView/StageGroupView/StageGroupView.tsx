import { use } from "react";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import type {
  IStageGroupName,
  IStageName,
  ITargetLanguageItem,
} from "~/utils/lib";
import { stageGroupMetadataMap, stageMetadataMap } from "~/utils/lib";

import type { ITaskWithStageInStageGroup } from "../../../../types";

import StageGroupMetadataView from "./StageGroupMetadataView";
import StageListView from "./StageListView";

interface Props {
  stageGroupName: IStageGroupName;
  targetLanguageItem?: ITargetLanguageItem;
}

const StageGroupView = ({ stageGroupName, targetLanguageItem }: Props) => {
  const { stageGroupMetadataService, stageMetadataService } =
    use(MyLessonContext);

  const { lesson } = use(LessonContext);

  const stageGroupMetadata = stageGroupMetadataMap[stageGroupName];

  const stageNamesInStageGroup =
    stageGroupMetadataService.pickStageNamesInStageGroup(
      stageMetadataMap,
      stageGroupName
    );

  const isStageInStageGroup = (stageName: IStageName) => {
    return (
      stageMetadataService.pickStageMetadataByName(stageMetadataMap, stageName)
        .groupName === stageGroupName
    );
  };

  const tasksWithStageInStageGroup: ITaskWithStageInStageGroup[] = lesson.tasks
    .map((task) => {
      const stage = task.stages.find((stage) =>
        isStageInStageGroup(stage.name)
      );

      if (stage) {
        return {
          task,
          stage,
        };
      }

      return undefined;
    })
    .flat()
    .filter((taskWithStage) => taskWithStage !== undefined);

  const uniqueTasksWithStageInStageGroup = tasksWithStageInStageGroup.reduce<
    ITaskWithStageInStageGroup[]
  >((acc, taskWithStage) => {
    const isDuplicated = !!acc.find((d) => d.task.id === taskWithStage.task.id);

    if (!isDuplicated) {
      return [...acc, taskWithStage];
    }

    return acc;
  }, []);

  const timing = tasksWithStageInStageGroup.reduce(
    (acc, taskWithStageInStageGroup) =>
      acc + taskWithStageInStageGroup.stage.timing,
    0
  );

  return (
    <>
      <StageGroupMetadataView stageGroupName={stageGroupName} timing={timing} />

      <StageListView
        targetLanguageItem={targetLanguageItem}
        stageNames={stageNamesInStageGroup}
        stageGroupColor={stageGroupMetadata.color}
        uniqueTasksWithStage={uniqueTasksWithStageInStageGroup}
      />
    </>
  );
};

export default StageGroupView;
