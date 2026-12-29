import { stageGroupMetadataMap, stageGroupNames } from "~/utils/lib";

import { StageGroupView } from "./StageGroupView";

interface Props {}

const PreStageGroupSectionList = ({}: Props) => {
  return (
    <>
      {stageGroupNames.map(
        (stageGroupName) =>
          stageGroupMetadataMap[stageGroupName].part === "pre" && (
            <StageGroupView
              key={stageGroupName}
              stageGroupName={stageGroupName}
            />
          )
      )}
    </>
  );
};

export default PreStageGroupSectionList;
