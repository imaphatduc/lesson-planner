import { use } from "react";

import { DndContext, type DragEndEvent } from "@dnd-kit/core";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import { TabView } from "~/adapters/components";

import {
  stageGroupMetadataMap,
  stageGroupNames,
  stageMetadataMap,
} from "~/utils/lib";

import StageGroupSection from "./StageGroupSection";

const PlanningStepTwo = () => {
  const { stageMetadataService } = use(MyLessonContext);

  const {
    lesson,
    taskService,
    targetLanguageItemService,
    currentTargetLanguageItem,
  } = use(LessonContext);

  const handleDragEnd = async (e: DragEndEvent) => {
    const { active, over } = e;

    const taskId = active.data.current?.taskId;

    const overData = over?.data.current as
      | keyof typeof stageMetadataMap
      | undefined;

    if (overData && typeof taskId === "number") {
      await taskService.moveTaskIntoStage(
        lesson.id,
        currentTargetLanguageItem.id,
        taskId,
        stageGroupMetadataMap,
        stageMetadataMap,
        stageMetadataService,
        overData
      );
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="space-y-5">
        <StageGroupSection
          stageGroupName="Lead-in"
          stageGroupMetadata={stageGroupMetadataMap["Lead-in"]}
        />

        <div className="border border-neutral-600 pb-5 shadow-2xl p-3 rounded-2xl">
          <TabView
            tabs={lesson.targetLanguageItems}
            activeTabId={currentTargetLanguageItem?.id}
            setActiveTabId={async (targetLanguageItemId: number) =>
              await targetLanguageItemService.chooseTargetLanguageItemAsCurrent(
                lesson.id,
                targetLanguageItemId
              )
            }
          >
            {lesson.targetLanguageItems.map((targetLanguageItem) => (
              <div key={targetLanguageItem.id} className="space-y-5">
                {targetLanguageItem.id === currentTargetLanguageItem?.id &&
                  stageGroupNames
                    .filter((d) => d !== "Lead-in" && d !== "Production")
                    .map((stageGroupName) => (
                      <StageGroupSection
                        key={stageGroupName}
                        stageGroupName={stageGroupName}
                        stageGroupMetadata={
                          stageGroupMetadataMap[stageGroupName]
                        }
                      />
                    ))}
              </div>
            ))}
          </TabView>
        </div>

        <StageGroupSection
          stageGroupName="Production"
          stageGroupMetadata={stageGroupMetadataMap["Production"]}
        />
      </div>
    </DndContext>
  );
};

export default PlanningStepTwo;
