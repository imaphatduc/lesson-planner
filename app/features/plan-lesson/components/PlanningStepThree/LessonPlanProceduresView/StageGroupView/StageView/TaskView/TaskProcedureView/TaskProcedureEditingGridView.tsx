import { use } from "react";

//

import { LessonContext } from "~/contexts";

import {
  editorFactory,
  GridLayoutNestedInTableView,
} from "~/adapters/components";

import type { IProcedure, IStageName } from "~/utils/lib";

import TaskProcedureInput from "./TaskProcedureInput";

interface Props {
  stageName: IStageName;
  taskId: number;
  procedure: IProcedure;
  setEditing: (d: boolean) => void;
}

const TaskProcedureEditingGridView = ({
  stageName,
  taskId,
  procedure,
  setEditing,
}: Props) => {
  const { lesson, taskService } = use(LessonContext);

  const [taskProcedureActivitiesEditor, taskProcedureContentEditor] =
    editorFactory([
      {
        defaultValue: procedure.activities,
        contentSetter: async (taskProcedureActivities) =>
          await taskService.editStageProcedure(
            lesson.id,
            taskId,
            stageName,
            procedure.id,
            { activities: taskProcedureActivities }
          ),
      },
      {
        defaultValue: procedure.content,
        contentSetter: async (taskProcedureContent) =>
          await taskService.editStageProcedure(
            lesson.id,
            taskId,
            stageName,
            procedure.id,
            { content: taskProcedureContent }
          ),
      },
    ]);

  return (
    taskProcedureActivitiesEditor &&
    taskProcedureContentEditor && (
      <GridLayoutNestedInTableView
        Left={<TaskProcedureInput editor={taskProcedureActivitiesEditor} />}
        Right={
          <TaskProcedureInput editor={taskProcedureContentEditor}>
            <button
              className="px-3 py-1 rounded-b-sm text-white bg-green-700 hover:bg-green-800 transition cursor-pointer"
              onClick={() => setEditing(false)}
            >
              Done
            </button>
          </TaskProcedureInput>
        }
      />
    )
  );
};

export default TaskProcedureEditingGridView;
