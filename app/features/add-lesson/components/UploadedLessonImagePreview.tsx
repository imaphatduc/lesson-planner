import { XButton } from "~/adapters/components";

import { removeLessonImage } from "../api";
import type { PendingLesson } from "../lib";

interface Props {
  pendingLesson: PendingLesson;
  updatePendingLesson: (payload: Partial<PendingLesson>) => void;
}

const UploadedLessonImagePreview = ({
  pendingLesson,
  updatePendingLesson,
}: Props) => {
  return (
    <div className="relative">
      <img
        src={pendingLesson.image}
        alt="Preview"
        className="w-full h-full rounded-md"
      />
      <XButton onClick={() => removeLessonImage(updatePendingLesson)} />
    </div>
  );
};

export default UploadedLessonImagePreview;
