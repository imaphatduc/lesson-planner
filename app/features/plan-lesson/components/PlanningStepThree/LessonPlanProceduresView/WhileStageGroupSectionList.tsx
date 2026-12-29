import { Fragment, use } from "react";

//

import { LessonContext } from "~/contexts";

import { stageGroupMetadataMap, stageGroupNames } from "~/utils/lib";
import type { IStageGroupName } from "~/utils/lib";

import { StageGroupView } from "./StageGroupView";

interface Props {
  isStageGroupSectionVisible: (
    stageGroupName: IStageGroupName,
    targetLanguageItemId: number
  ) => boolean;
}

const WhileStageGroupSectionList = ({ isStageGroupSectionVisible }: Props) => {
  const { lesson } = use(LessonContext);

  const whileStageGroupNames = stageGroupNames.filter(
    (stageGroupName) => stageGroupMetadataMap[stageGroupName].part === "while"
  );

  return (
    <>
      {lesson.targetLanguageItems.map((targetLanguageItem) => (
        <Fragment key={targetLanguageItem.id}>
          {whileStageGroupNames.map(
            (stageGroupName) =>
              isStageGroupSectionVisible(
                stageGroupName,
                targetLanguageItem.id
              ) && (
                <StageGroupView
                  key={stageGroupName}
                  stageGroupName={stageGroupName}
                  targetLanguageItem={targetLanguageItem}
                />
              )
          )}
        </Fragment>
      ))}
    </>
  );
};

export default WhileStageGroupSectionList;
