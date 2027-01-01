import type { PendingLesson } from "../lib";

export const removeLessonImage = (
  updatePendingLesson: (payload: Partial<PendingLesson>) => void
) => {
  updatePendingLesson({ image: "" });
};
