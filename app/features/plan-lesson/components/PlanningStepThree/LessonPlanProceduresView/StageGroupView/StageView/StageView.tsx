//

import type { IStageName } from "~/utils/lib";

import type { ITaskWithStageInStageGroup } from "../../../../../types";

import TaskInStageListView from "./TaskInStageListView";

interface Props {
  stageName: IStageName;
  stageGroupColor: string;
  tasksWithStage: ITaskWithStageInStageGroup[];
  uniqueTasksWithStageInStageGroup: ITaskWithStageInStageGroup[];
}

const StageView = ({
  stageName,
  stageGroupColor,
  tasksWithStage,
  uniqueTasksWithStageInStageGroup,
}: Props) => {
  return (
    <>
      <TaskInStageListView
        stageName={stageName}
        stageGroupColor={stageGroupColor}
        tasksWithStage={tasksWithStage}
        uniqueTasksWithStageInStageGroup={uniqueTasksWithStageInStageGroup}
      />
    </>
  );
};

export default StageView;
