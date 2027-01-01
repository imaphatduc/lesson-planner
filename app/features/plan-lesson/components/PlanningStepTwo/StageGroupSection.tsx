import { use } from "react";

import { procedureMetadataMap } from "resources/procedures";

import { MyLessonContext } from "~/contexts";

import StageDropSlot from "./StageDropSlot";
import TaskDragItemsSection from "./TaskDragItemsSection";

interface Props {
  stageGroupName: string;
  procedureCode: string;
}

const StageGroupSection = ({ stageGroupName, procedureCode }: Props) => {
  const { procedureMetadataService } = use(MyLessonContext);

  const stageGroupMetadataMap =
    procedureMetadataMap[procedureCode].stageGroupMetadataMap;

  const stageGroupMetadata = stageGroupMetadataMap[stageGroupName];

  const stageNamesInStageGroup =
    procedureMetadataService.pickStageNamesInStageGroup(
      procedureMetadataMap,
      procedureCode,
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
