import { use } from "react";

//

import { LessonContext } from "~/contexts";

import { TabView } from "~/adapters/components";

import EditTargetLanguageItemView from "./EditTargetLanguageItemView";

const PlanningStepOne = () => {
  const { lesson, currentTargetLanguageItem, targetLanguageItemService } =
    use(LessonContext);

  const addTargetLanguageItemTab = async () => {
    await targetLanguageItemService.addTargetLanguageItem(lesson.id, {
      id: lesson.targetLanguageItems.length + 1,
      name: "",
      current: true,
    });
  };

  const removeTargetLanguageItemTab = async (targetLanguageItemId: number) => {
    await targetLanguageItemService.deleteTargetLanguageItem(
      lesson.id,
      targetLanguageItemId
    );
  };

  const setCurrentTargetLanguageItem = async (targetLanguageItemId: number) => {
    await targetLanguageItemService.chooseTargetLanguageItemAsCurrent(
      lesson.id,
      targetLanguageItemId
    );
  };

  return (
    <TabView
      tabs={lesson.targetLanguageItems}
      activeTabId={currentTargetLanguageItem?.id}
      setActiveTabId={setCurrentTargetLanguageItem}
      addTab={addTargetLanguageItemTab}
      removeTab={removeTargetLanguageItemTab}
    >
      {currentTargetLanguageItem && (
        <EditTargetLanguageItemView
          targetLanguageItem={currentTargetLanguageItem}
        />
      )}
    </TabView>
  );
};

export default PlanningStepOne;
