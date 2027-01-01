import { use } from "react";

import { DndContext, type DragEndEvent } from "@dnd-kit/core";

//

import { procedureMetadataMap } from "resources/procedures";

import { LessonContext, MyLessonContext } from "~/contexts";

import { TabView } from "~/adapters/components";

import StageGroupSection from "./StageGroupSection";

const PlanningStepTwo = () => {
  const { procedureMetadataService } = use(MyLessonContext);

  const {
    lesson,
    taskService,
    targetLanguageItemService,
    currentTargetLanguageItem,
  } = use(LessonContext);

  const procedureCode = lesson.procedureCode;

  const stageGroupMetadataMap =
    procedureMetadataMap[procedureCode].stageGroupMetadataMap;
  const stageGroupNames = Object.keys(stageGroupMetadataMap);

  const stageMetadataMap = procedureMetadataMap[procedureCode].stageMetadataMap;

  const handleDragEnd = async (e: DragEndEvent) => {
    const { active, over } = e;

    const taskId = active.data.current?.taskId;

    const overData = over?.data.current as
      | keyof typeof stageMetadataMap
      | undefined;

    if (overData && typeof taskId === "number") {
      await taskService.moveTaskIntoStage(
        lesson,
        currentTargetLanguageItem.id,
        taskId,
        procedureMetadataMap,
        procedureMetadataService,
        overData
      );
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="space-y-5">
        <StageGroupSection
          stageGroupName="Lead-in"
          procedureCode={procedureCode}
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
                        procedureCode={procedureCode}
                      />
                    ))}
              </div>
            ))}
          </TabView>
        </div>

        <StageGroupSection
          stageGroupName="Production"
          procedureCode={procedureCode}
        />
      </div>
    </DndContext>
  );
};

export default PlanningStepTwo;
