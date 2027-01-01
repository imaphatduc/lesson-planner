import type { PendingLesson } from "../lib";

export const uploadLessonImage = (
  updatePendingLesson: (payload: Partial<PendingLesson>) => void,
  file: File
) => {
  const src = URL.createObjectURL(file);

  const reader = new FileReader();

  reader.onloadend = () => {
    updatePendingLesson({ image: src });
  };

  reader.readAsDataURL(file);
};
