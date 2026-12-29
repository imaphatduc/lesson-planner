//

import type { IStageName } from "~/utils/lib";

import type { ITaskWithStageInStageGroup } from "../../../../../types";

import { TaskView } from "./TaskView";

interface Props {
  stageGroupColor: string;
  stageName: IStageName;
  tasksWithStage: ITaskWithStageInStageGroup[];
  uniqueTasksWithStageInStageGroup: ITaskWithStageInStageGroup[];
}

const TaskInStageListView = ({
  stageGroupColor,
  stageName,
  tasksWithStage,
  uniqueTasksWithStageInStageGroup,
}: Props) => {
  const numProceduresInStage = tasksWithStage.reduce(
    (acc, taskWithStage) => acc + taskWithStage.stage.procedures.length,
    0
  );

  return (
    <>
      {tasksWithStage.map((taskWithStage) => (
        <TaskView
          key={taskWithStage.task.id}
          stageName={stageName}
          numProceduresInTaskStage={numProceduresInStage}
          stageGroupColor={stageGroupColor}
          taskWithStage={taskWithStage}
          uniqueTasksWithStageInStageGroup={uniqueTasksWithStageInStageGroup}
        />
      ))}
    </>
  );
};

export default TaskInStageListView;
