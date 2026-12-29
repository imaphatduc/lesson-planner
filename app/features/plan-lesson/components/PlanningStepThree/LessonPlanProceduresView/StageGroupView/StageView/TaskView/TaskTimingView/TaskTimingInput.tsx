import type { ChangeEvent } from "react";
import { use } from "react";

//

import { LessonContext } from "~/contexts";

import type { IStageName } from "~/utils/lib";

import { Input } from "~/utils/components";

interface Props {
  stageName: IStageName;
  stageTiming: number;
  taskId: number;
}

const TaskTimingInput = ({ stageName, stageTiming, taskId }: Props) => {
  const { lesson, taskService } = use(LessonContext);

  const handleTaskTimingInputChange = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const timing = parseInt(e.target.value);

    await taskService.updateStageTiming(lesson.id, taskId, stageName, timing);
  };

  return (
    <Input
      type="number"
      defaultValue={stageTiming}
      onChange={handleTaskTimingInputChange}
      style={{
        textAlign: "right",
        width: "2rem",
      }}
    />
  );
};

export default TaskTimingInput;
