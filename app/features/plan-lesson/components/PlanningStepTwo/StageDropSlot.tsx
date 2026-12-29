import { use } from "react";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import { DragItem, DropSlot, XButton } from "~/adapters/components";

import type { IStageName } from "~/utils/lib";
import { stageGroupMetadataMap, stageMetadataMap } from "~/utils/lib";

interface Props {
  stageName: IStageName;
}

const StageDropSlot = ({ stageName }: Props) => {
  const { stageMetadataService } = use(MyLessonContext);
  const { lesson, currentTargetLanguageItem, taskService } = use(LessonContext);

  if (!currentTargetLanguageItem) return;

  const tasksInStage = taskService.pickAllTasksInStage(
    lesson,
    currentTargetLanguageItem.id,
    stageName
  );

  const handleButtonClick = async (taskId: number) => {
    await taskService.moveTaskOutOfStage(
      lesson.id,
      currentTargetLanguageItem.id,
      taskId,
      stageGroupMetadataMap,
      stageMetadataMap,
      stageMetadataService,
      stageName
    );
  };

  return (
    <DropSlot
      className="border-2 border-dashed border-neutral-500 rounded-md p-1"
      id={stageName}
      data={stageName}
    >
      <div className="flex gap-3">
        {tasksInStage
          .sort((taskA, taskB) => taskA.id - taskB.id)
          .map((task) => (
            <DragItem
              key={`${stageName}-${task.id}`}
              id={`${stageName}-${task.id}`}
              disabled
              className="relative w-20 bg-neutral-300 dark:bg-neutral-500 rounded-sm text-center"
              buttonWhenDisabled={
                <XButton
                  onClick={async () => await handleButtonClick(task.id)}
                />
              }
            >
              {task.id}
            </DragItem>
          ))}

        <p>{stageName}</p>
      </div>
    </DropSlot>
  );
};

export default StageDropSlot;
