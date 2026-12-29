import type { IStageName } from "~/utils/lib";

import TaskTimingInput from "./TaskTimingInput";

interface Props {
  stageName: IStageName;
  stageTiming: number;
  taskId: number;
}

const EditableTaskTimingView = ({ stageName, stageTiming, taskId }: Props) => {
  return (
    <div className="flex items-center gap-1">
      <p>(</p>

      <TaskTimingInput
        stageName={stageName}
        taskId={taskId}
        stageTiming={stageTiming}
      />

      <p> minutes)</p>
    </div>
  );
};

export default EditableTaskTimingView;
