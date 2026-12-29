import { use } from "react";

//

import { LessonContext } from "~/contexts";

import type { IStageName } from "~/utils/lib";

import type { ITaskWithStageInStageGroup } from "../../../../../../types";

import TaskProcedureDropSlot from "./TaskProcedureView/TaskProcedureDropSlot";
import TaskMetadataView from "./TaskMetadataView";
import { EditableTaskInstructionsView } from "./TaskInstructionsView";
import { EditableTaskProcedureView } from "./TaskProcedureView";

interface Props {
  stageGroupColor: string;
  stageName: IStageName;
  numProceduresInTaskStage: number;
  taskWithStage: ITaskWithStageInStageGroup;
  uniqueTasksWithStageInStageGroup: ITaskWithStageInStageGroup[];
}

const TaskView = ({
  stageGroupColor,
  stageName,
  numProceduresInTaskStage,
  taskWithStage,
  uniqueTasksWithStageInStageGroup,
}: Props) => {
  const { isPreviewingLesson } = use(LessonContext);

  const isTaskDisplayed = (taskWithStage: ITaskWithStageInStageGroup) => {
    return uniqueTasksWithStageInStageGroup.find(
      (taskPlus) =>
        taskPlus.task.id === taskWithStage.task.id &&
        taskPlus.stage.name === taskWithStage.stage.name
    );
  };

  return (
    <>
      <tr>
        <td
          className="px-2 h-full space-y-2 align-top"
          rowSpan={
            !isPreviewingLesson
              ? 1 + 3 * numProceduresInTaskStage + 4
              : 1 + 1 * numProceduresInTaskStage
          }
        >
          {!isPreviewingLesson && (
            <TaskMetadataView
              stageName={stageName}
              stageTiming={taskWithStage.stage.timing}
              taskId={taskWithStage.task.id}
              stageGroupColor={stageGroupColor}
            />
          )}
        </td>

        <td></td>

        <td>
          {isTaskDisplayed(taskWithStage) && (
            <EditableTaskInstructionsView
              taskInstructions={taskWithStage.task.instructions}
              taskId={taskWithStage.task.id}
              taskTiming={taskWithStage.task.stages.reduce(
                (acc, d) => acc + d.timing,
                0
              )}
            />
          )}
        </td>
      </tr>

      {taskWithStage.stage.procedures.map((procedure) => (
        <EditableTaskProcedureView
          key={procedure.id}
          taskId={taskWithStage.task.id}
          stageName={stageName}
          procedure={procedure}
        />
      ))}

      {!isPreviewingLesson ? (
        <TaskProcedureDropSlot
          stageName={stageName}
          taskId={taskWithStage.task.id}
        />
      ) : (
        <></>
      )}
    </>
  );
};

export default TaskView;
