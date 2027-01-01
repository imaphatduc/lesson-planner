import { use } from "react";

//

import { procedureMetadataMap } from "resources/procedures";

import { LessonContext, MyLessonContext } from "~/contexts";

import { DragItem } from "~/adapters/components";

interface Props {
  stageGroupName: string;
}

const TaskDragItemsSection = ({ stageGroupName }: Props) => {
  const { procedureMetadataService } = use(MyLessonContext);

  const { lesson, currentTargetLanguageItem, taskService } = use(LessonContext);

  const tasksInStageGroup = taskService.pickAllTasksInStageGroup(
    lesson,
    currentTargetLanguageItem.id,
    procedureMetadataMap,
    procedureMetadataService,
    stageGroupName
  );

  return (
    <div className="flex gap-3">
      {tasksInStageGroup.map((task) => (
        <DragItem
          key={`${stageGroupName}-${task.id}`}
          id={`${stageGroupName}-${task.id}`}
          data={{ taskId: task.id }}
          className="relative w-20 bg-neutral-300 dark:bg-neutral-500 rounded-sm text-center"
        >
          {task.id}
        </DragItem>
      ))}
    </div>
  );
};

export default TaskDragItemsSection;
