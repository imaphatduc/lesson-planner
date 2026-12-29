import { use } from "react";

//

import { LessonContext } from "~/contexts";

const ToggleLessonPreviewButton = () => {
  const { isPreviewingLesson, toggleLessonPreview } = use(LessonContext);

  return (
    <button
      className={
        isPreviewingLesson
          ? "p-2 text-white bg-red-700 rounded-sm hover:bg-red-800 cursor-pointer transition"
          : "p-2 text-white bg-teal-700 rounded-sm hover:bg-teal-800 cursor-pointer transition"
      }
      onClick={() => {
        toggleLessonPreview();
      }}
    >
      Preview
    </button>
  );
};

export default ToggleLessonPreviewButton;
