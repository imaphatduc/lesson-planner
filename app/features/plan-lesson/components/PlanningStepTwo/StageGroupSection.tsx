import { use } from "react";

import { MyLessonContext } from "~/contexts";

import type { IStageGroupMetadata, IStageGroupName } from "~/utils/lib";
import { stageMetadataMap } from "~/utils/lib";

import StageDropSlot from "./StageDropSlot";
import TaskDragItemsSection from "./TaskDragItemsSection";

interface Props {
  stageGroupName: IStageGroupName;
  stageGroupMetadata: IStageGroupMetadata;
}

const StageGroupSection = ({ stageGroupName, stageGroupMetadata }: Props) => {
  const { stageGroupMetadataService } = use(MyLessonContext);

  const stageNamesInStageGroup =
    stageGroupMetadataService.pickStageNamesInStageGroup(
      stageMetadataMap,
      stageGroupName
    );

  return (
    <div className="space-y-2">
      <h3 className={stageGroupMetadata.color}>{stageGroupName}</h3>

      <TaskDragItemsSection stageGroupName={stageGroupName} />

      {stageNamesInStageGroup.map((stageName) => (
        <StageDropSlot key={stageName} stageName={stageName} />
      ))}
    </div>
  );
};

export default StageGroupSection;
