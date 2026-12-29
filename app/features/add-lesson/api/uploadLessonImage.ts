import type { ILesson } from "~/utils/lib";

export const uploadLessonImage = (
  updatePendingLesson: (payload: Partial<ILesson>) => void,
  file: File
) => {
  const src = URL.createObjectURL(file);

  const reader = new FileReader();

  reader.onloadend = () => {
    updatePendingLesson({ image: src });
  };

  reader.readAsDataURL(file);
};
