import { FileUploader } from "~/utils/components";
import type { ILesson } from "~/utils/lib";

import { uploadLessonImage } from "../api";

import UploadedLessonImagePreview from "./UploadedLessonImagePreview";

interface Props {
  pendingLesson: ILesson;
  updatePendingLesson: (payload: Partial<ILesson>) => void;
}

const LessonImageUploader = ({ pendingLesson, updatePendingLesson }: Props) => {
  const handleLessonImageFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      uploadLessonImage(updatePendingLesson, file);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <FileUploader
        inputId="lesson-upload"
        required
        accept="image/*"
        className="hidden"
        onChange={handleLessonImageFileChange}
      >
        Choose Image
      </FileUploader>

      {pendingLesson.image.length > 0 && (
        <UploadedLessonImagePreview
          pendingLesson={pendingLesson}
          updatePendingLesson={updatePendingLesson}
        />
      )}
    </div>
  );
};

export default LessonImageUploader;
