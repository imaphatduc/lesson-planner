import { use } from "react";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import type { IStageGroupName, ITargetLanguageItem } from "~/utils/lib";
import { stageGroupMetadataMap, stageMetadataMap } from "~/utils/lib";

import {
  MultipleSelection,
  QuestionLayout,
  Selection,
  Input,
} from "~/utils/components";

import HighlightedTargetLanguageItemName from "./HighlightedTargetLanguageItemName";

interface Props {
  targetLanguageItem: ITargetLanguageItem;
}

const EditLanguageItemView = ({ targetLanguageItem }: Props) => {
  const { stageGroupMetadataService, stageMetadataService } =
    use(MyLessonContext);

  const { lesson, taskService, targetLanguageItemService } = use(LessonContext);

  const selectedTaskDisplay = (targetLanguageItemId: string | number) =>
    `Task ${
      typeof targetLanguageItemId === "number"
        ? targetLanguageItemId
        : parseInt(targetLanguageItemId) + 1
    }`;

  const tasksSuitableForStageGroup =
    taskService.pickAllTasksSuitableForStageGroup(
      lesson,
      targetLanguageItem.id
    );

  const tasksInSettingContextStageGroup = taskService.pickAllTasksInStageGroup(
    lesson,
    targetLanguageItem.id,
    stageGroupMetadataMap,
    stageGroupMetadataService,
    stageMetadataMap,
    stageMetadataService,
    "Setting context"
  );

  const tasksInPresentationStageGroup = taskService.pickAllTasksInStageGroup(
    lesson,
    targetLanguageItem.id,
    stageGroupMetadataMap,
    stageGroupMetadataService,
    stageMetadataMap,
    stageMetadataService,
    "Presentation"
  );

  const tasksInPracticeStageGroup = taskService.pickAllTasksInStageGroup(
    lesson,
    targetLanguageItem.id,
    stageGroupMetadataMap,
    stageGroupMetadataService,
    stageMetadataMap,
    stageMetadataService,
    "Practice"
  );

  /**
   * Move a task into Presentation stage group.
   *
   * Any tasks that are previously assigned as a presentation task
   * are removed.
   *
   * @param taskId
   */
  const setPresentationTask = async (taskId: number) => {
    for (const task of tasksInPresentationStageGroup) {
      if (task.id === taskId) continue;

      await taskService.moveTaskOutOfStageGroup(
        lesson.id,
        targetLanguageItem.id,
        task.id,
        "Presentation"
      );
    }

    await taskService.moveTaskIntoStageGroup(
      lesson.id,
      targetLanguageItem.id,
      taskId,
      "Presentation"
    );
  };

  return (
    <div className="space-y-5">
      <QuestionLayout order={0} question="What is the target language item">
        <Input
          defaultValue={targetLanguageItem.name}
          onChange={async (e) =>
            await targetLanguageItemService.chooseTargetLanguageItemAsCurrent(
              lesson.id,
              targetLanguageItem.id,
              e.target.value
            )
          }
        />
      </QuestionLayout>

      <QuestionLayout
        order={1}
        question={
          <span>
            What task sets the context for the{" "}
            <HighlightedTargetLanguageItemName
              targetLanguageItemName={targetLanguageItem.name}
            />
          </span>
        }
      >
        <MultipleSelection
          sectionId="Setting context"
          options={tasksSuitableForStageGroup.map((task) => task.id)}
          selectedOptions={tasksInSettingContextStageGroup.map(
            (task) => task.id
          )}
          setSelectedOption={async (stageGroupName: string, taskId: number) =>
            await taskService.moveTaskIntoStageGroup(
              lesson.id,
              targetLanguageItem.id,
              taskId,
              stageGroupName as IStageGroupName
            )
          }
          removeSelectedOption={async (taskId: number) =>
            await taskService.moveTaskOutOfStageGroup(
              lesson.id,
              targetLanguageItem.id,
              taskId,
              "Setting context"
            )
          }
          display={selectedTaskDisplay}
        />
      </QuestionLayout>

      <QuestionLayout
        order={2}
        question={
          <span>
            What task conveys the{" "}
            <HighlightedTargetLanguageItemName
              targetLanguageItemName={targetLanguageItem.name}
            />
          </span>
        }
      >
        <Selection
          sectionId="Presentation"
          options={tasksSuitableForStageGroup.map((task) => task.id)}
          selectedOption={tasksInPresentationStageGroup[0]?.id}
          setSelectedOption={(_, taskId: number) => setPresentationTask(taskId)}
          display={selectedTaskDisplay}
        />
      </QuestionLayout>

      <QuestionLayout
        order={3}
        question={
          <span>
            What task(s) offer some practice for the{" "}
            <HighlightedTargetLanguageItemName
              targetLanguageItemName={targetLanguageItem.name}
            />
          </span>
        }
      >
        <MultipleSelection
          sectionId="Practice"
          options={tasksSuitableForStageGroup.map((task) => task.id)}
          selectedOptions={tasksInPracticeStageGroup.map((task) => task.id)}
          setSelectedOption={async (stageGroupName: string, taskId: number) =>
            await taskService.moveTaskIntoStageGroup(
              lesson.id,
              targetLanguageItem.id,
              taskId,
              stageGroupName as IStageGroupName
            )
          }
          removeSelectedOption={async (taskId: number) =>
            await taskService.moveTaskOutOfStageGroup(
              lesson.id,
              targetLanguageItem.id,
              taskId,
              "Practice"
            )
          }
          display={selectedTaskDisplay}
        />
      </QuestionLayout>
    </div>
  );
};

export default EditLanguageItemView;
