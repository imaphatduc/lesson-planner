import { Fragment, use } from "react";

//

import { LessonContext } from "~/contexts";
import type { ILesson } from "~/utils/lib";

import { procedureMetadataMap } from "resources/procedures";

import { StageGroupView } from "./StageGroupView";

interface Props {
  lesson: ILesson;
  isStageGroupSectionVisible: (
    stageGroupName: string,
    targetLanguageItemId: number
  ) => boolean;
}

const WhileStageGroupSectionList = ({ isStageGroupSectionVisible }: Props) => {
  const { lesson } = use(LessonContext);

  const { procedureCode } = lesson;

  const stageGroupMetadataMap =
    procedureMetadataMap[procedureCode].stageGroupMetadataMap;

  const stageGroupNames = Object.keys(stageGroupMetadataMap);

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
