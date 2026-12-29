import { use, useState } from "react";

//

import { LessonContext } from "~/contexts";

import TaskInstructionsTextArea from "./TaskInstructionsTextArea";
import OpenTaskInstructionsEditingViewButton from "./OpenTaskInstructionsEditingViewButton";

interface Props {
  taskInstructions: string;
  taskId: number;
  taskTiming: number;
}

const EditableTaskInstructionsView = ({
  taskInstructions,
  taskId,
  taskTiming,
}: Props) => {
  const { isPreviewingLesson } = use(LessonContext);

  const [isEditingTaskInstructions, setIsEditingTaskInstructions] =
    useState(false);

  return (
    <div
      className={
        taskInstructions && !isEditingTaskInstructions && !isPreviewingLesson
          ? "pt-4 pb-16 font-bold hover:bg-gray-300 dark:hover:bg-gray-700 cursor-pointer"
          : "py-2 font-bold"
      }
      onClick={
        !isEditingTaskInstructions && !isPreviewingLesson
          ? () => setIsEditingTaskInstructions(true)
          : () => {}
      }
    >
      <span>TASK {taskId + 1}</span>

      <div className="mt-2"></div>

      {isEditingTaskInstructions && (
        <TaskInstructionsTextArea
          taskId={taskId}
          taskInstructions={taskInstructions}
          closeTaskInstructionsEditingView={() =>
            setIsEditingTaskInstructions(false)
          }
        />
      )}

      {!isEditingTaskInstructions && taskInstructions && (
        <span>: {taskInstructions}</span>
      )}

      {!isPreviewingLesson &&
        (isEditingTaskInstructions || !taskInstructions) && (
          <OpenTaskInstructionsEditingViewButton
            openTaskInstructionsEditingView={() =>
              setIsEditingTaskInstructions(true)
            }
          />
        )}

      <p className="font-normal">({taskTiming} minutes)</p>
    </div>
  );
};

export default EditableTaskInstructionsView;
