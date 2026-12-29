import { XButton } from "~/adapters/components";

import type { ILesson } from "~/utils/lib";

import { removeLessonImage } from "../api";

interface Props {
  pendingLesson: ILesson;
  updatePendingLesson: (payload: Partial<ILesson>) => void;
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
