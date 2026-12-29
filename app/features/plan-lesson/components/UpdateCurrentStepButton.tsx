import { use } from "react";

//

import { LessonContext, MyLessonContext } from "~/contexts";

interface Props {
  axis: 1 | -1;
}

const UpdateCurrentStepButton = ({ axis }: Props) => {
  const { lessonService } = use(MyLessonContext);

  const { lesson } = use(LessonContext);

  return (
    <button
      className={
        axis > 0
          ? "p-2 text-white bg-teal-700 rounded-sm hover:bg-teal-800 cursor-pointer transition"
          : "p-2 text-white bg-red-700 rounded-sm hover:bg-red-800 cursor-pointer transition"
      }
      onClick={async () =>
        await lessonService.updateCurrentStep(lesson.id, axis)
      }
    >
      {axis > 0 ? "Next Step" : "Previous"}
    </button>
  );
};

export default UpdateCurrentStepButton;
