import { use } from "react";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import { DragItem } from "~/adapters/components";

import { stageGroupMetadataMap, stageMetadataMap } from "~/utils/lib";
import type { IStageGroupName } from "~/utils/lib";

interface Props {
  stageGroupName: IStageGroupName;
}

const TaskDragItemsSection = ({ stageGroupName }: Props) => {
  const { stageGroupMetadataService, stageMetadataService } =
    use(MyLessonContext);

  const { lesson, currentTargetLanguageItem, taskService } = use(LessonContext);

  const tasksInStageGroup = taskService.pickAllTasksInStageGroup(
    lesson,
    currentTargetLanguageItem.id,
    stageGroupMetadataMap,
    stageGroupMetadataService,
    stageMetadataMap,
    stageMetadataService,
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
