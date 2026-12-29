import type { MouseEvent } from "react";
import { use, useState } from "react";

//

import { LessonContext } from "~/contexts";

import {
  DragItem,
  GridLayoutNestedInTableView,
  XButton,
} from "~/adapters/components";

import type { IProcedure, IStageName } from "~/utils/lib";

import TaskProcedureEditingGridView from "./TaskProcedureEditingGridView";
import TaskProcedureDropSlot from "./TaskProcedureDropSlot";
import TaskProcedureTextView from "./TaskProcedureTextView";

interface Props {
  taskId: number;
  stageName: IStageName;
  procedure: IProcedure;
}

const EditableTaskProcedureView = ({ taskId, stageName, procedure }: Props) => {
  const { isPreviewingLesson, lesson, taskService } = use(LessonContext);

  const [isEditingTaskProcedure, setIsEditingTaskProcedure] = useState(false);

  const [isHoveringTaskProcedure, setIsHoveringTaskProcedure] = useState(false);

  const handleRemoveTaskProcedureButtonClick = async (e: MouseEvent) => {
    e.stopPropagation();
    await taskService.removeStageProcedure(
      lesson.id,
      taskId,
      stageName,
      procedure.id
    );
  };

  if (isEditingTaskProcedure) {
    return (
      <tr>
        <TaskProcedureEditingGridView
          stageName={stageName}
          taskId={taskId}
          procedure={procedure}
          setEditing={setIsEditingTaskProcedure}
        />
      </tr>
    );
  }

  return (
    <>
      {!isPreviewingLesson && (
        <TaskProcedureDropSlot
          taskId={taskId}
          stageName={stageName}
          procedureId={procedure.id}
        />
      )}

      <DragItem
        as="tr"
        disabled={isPreviewingLesson}
        id={`${stageName}-${taskId}-${procedure.id}`}
        data={{ stageName, taskId, procedure }}
        className={
          isHoveringTaskProcedure && !isPreviewingLesson
            ? " relative cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-700"
            : " relative"
        }
        onClickCapture={() => setIsEditingTaskProcedure(true)}
        onMouseEnter={() => setIsHoveringTaskProcedure(true)}
        onMouseLeave={() => setIsHoveringTaskProcedure(false)}
      >
        <GridLayoutNestedInTableView
          Left={<TaskProcedureTextView text={procedure.activities} />}
          Right={<TaskProcedureTextView text={procedure.content} />}
        />

        {isHoveringTaskProcedure && !isPreviewingLesson && (
          <XButton onMouseDownCapture={handleRemoveTaskProcedureButtonClick} />
        )}
      </DragItem>
    </>
  );
};

export default EditableTaskProcedureView;
