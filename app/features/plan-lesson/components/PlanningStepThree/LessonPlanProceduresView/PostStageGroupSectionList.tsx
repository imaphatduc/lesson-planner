import type { ILesson } from "~/utils/lib";

import { procedureMetadataMap } from "resources/procedures";

import { StageGroupView } from "./StageGroupView";

interface Props {
  lesson: ILesson;
}

const PostStageGroupSectionList = ({ lesson }: Props) => {
  const { procedureCode } = lesson;

  const stageGroupMetadataMap =
    procedureMetadataMap[procedureCode].stageGroupMetadataMap;

  const stageGroupNames = Object.keys(stageGroupMetadataMap);

  return (
    <>
      {stageGroupNames.map(
        (stageGroupName) =>
          stageGroupMetadataMap[stageGroupName].part === "post" && (
            <StageGroupView
              key={stageGroupName}
              stageGroupName={stageGroupName}
            />
          )
      )}
    </>
  );
};

export default PostStageGroupSectionList;
