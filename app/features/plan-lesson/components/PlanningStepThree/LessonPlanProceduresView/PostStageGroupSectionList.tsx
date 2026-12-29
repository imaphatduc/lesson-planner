import type { IStageGroupName } from "~/utils/lib";
import { stageGroupMetadataMap, stageGroupNames } from "~/utils/lib";

import { StageGroupView } from "./StageGroupView";

interface Props {}

const PostStageGroupSectionList = ({}: Props) => {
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
