import { use, useState } from "react";

//

import { LessonContext } from "~/contexts";

import {
  editorFactory,
  GridLayoutNestedInTableView,
} from "~/adapters/components";

import type { IStageName } from "~/utils/lib";

import TaskProcedureInput from "./TaskProcedureInput";
import AddTaskProcedureButton from "./AddTaskProcedureButton";

interface Props {
  stageName: IStageName;
  taskId: number;
  procedureId?: number;
}

const AddTaskProcedureGridView = ({
  stageName,
  taskId,
  procedureId,
}: Props) => {
  const { lesson, taskService } = use(LessonContext);

  const [pendingTaskProcedure, setPendingTaskProcedure] = useState({
    activities: "",
    content: "",
  });

  const editPendingTaskProcedure = (activities: string, content: string) => {
    setPendingTaskProcedure({
      ...(activities.length > 0
        ? { activities }
        : { activities: pendingTaskProcedure.activities }),
      ...(content.length > 0
        ? { content }
        : { content: pendingTaskProcedure.content }),
    });
  };

  const handleAddTaskProcedureButtonClick = async () => {
    await taskService.addStageProcedure(lesson.id, taskId, stageName, {
      id: procedureId,
      activities: pendingTaskProcedure.activities,
      content: pendingTaskProcedure.content,
    });

    setPendingTaskProcedure({
      activities: "",
      content: "",
    });

    taskProcedureActivitiesEditor?.commands.setContent("");
    taskProcedureContentEditor?.commands.setContent("");
  };

  const [taskProcedureActivitiesEditor, taskProcedureContentEditor] =
    editorFactory([
      {
        defaultValue: "",
        contentSetter: (taskProcedureActivities) =>
          editPendingTaskProcedure(taskProcedureActivities, ""),
      },
      {
        defaultValue: "",
        contentSetter: (taskProcedureContent) =>
          editPendingTaskProcedure("", taskProcedureContent),
      },
    ]);

  return (
    taskProcedureActivitiesEditor &&
    taskProcedureContentEditor && (
      <GridLayoutNestedInTableView
        Left={<TaskProcedureInput editor={taskProcedureActivitiesEditor} />}
        Right={
          <div>
            <TaskProcedureInput editor={taskProcedureContentEditor} />
            <AddTaskProcedureButton
              onClick={handleAddTaskProcedureButtonClick}
            />
          </div>
        }
      />
    )
  );
};

export default AddTaskProcedureGridView;
