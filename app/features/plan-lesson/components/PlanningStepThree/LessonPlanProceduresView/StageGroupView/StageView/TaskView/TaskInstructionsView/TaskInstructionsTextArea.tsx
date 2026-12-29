import type { ChangeEvent } from "react";
import { use } from "react";

//

import { LessonContext } from "~/contexts";

import { TextArea } from "~/utils/components";

interface Props {
  taskId: number;
  taskInstructions: string;
  closeTaskInstructionsEditingView: () => void;
}

const TaskInstructionsTextarea = ({
  taskId,
  taskInstructions,
  closeTaskInstructionsEditingView,
}: Props) => {
  const { lesson, taskService } = use(LessonContext);

  const handleTaskInstructionsTextAreaChange = async (
    e: ChangeEvent<HTMLTextAreaElement>
  ) => {
    const instructions = e.target.value;

    await taskService.updateTaskInstructions(lesson.id, taskId, instructions);
  };

  return (
    <div>
      <TextArea
        defaultValue={taskInstructions}
        onChange={handleTaskInstructionsTextAreaChange}
      />
      <button
        className="font-normal text-white px-3 py-1 rounded-b-sm bg-green-700 hover:bg-green-800 transition cursor-pointer"
        onClick={closeTaskInstructionsEditingView}
      >
        Done
      </button>
    </div>
  );
};

export default TaskInstructionsTextarea;
