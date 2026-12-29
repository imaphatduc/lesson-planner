import type { IStageName } from "~/utils/lib";

import { EditableTaskTimingView } from "./TaskTimingView";

interface Props {
  stageGroupColor: string;
  stageName: IStageName;
  stageTiming: number;
  taskId: number;
}

const TaskMetadataView = ({
  stageGroupColor,
  stageName,
  stageTiming,
  taskId,
}: Props) => {
  return (
    <div className="h-full flex flex-col items-end text-right pt-4 pb-10">
      <p className={stageGroupColor}>{stageName}</p>

      <EditableTaskTimingView
        stageName={stageName}
        stageTiming={stageTiming}
        taskId={taskId}
      />
    </div>
  );
};

export default TaskMetadataView;
