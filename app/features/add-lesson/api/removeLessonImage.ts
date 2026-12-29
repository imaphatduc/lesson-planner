import type { ILesson } from "~/utils/lib";

export const removeLessonImage = (
  updatePendingLesson: (payload: Partial<ILesson>) => void
) => {
  updatePendingLesson({ image: "" });
};
