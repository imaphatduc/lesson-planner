import { v4 as uuid } from "uuid";

import type { ILesson } from "~/utils/lib";

export const pendingLessonDefault: ILesson = {
  id: uuid(),
  name: "",
  code: "A",
  objectives: {
    book: "",
    knowledge: "",
    ability: "",
    behavior: "",
  },
  book: "Friends Global",
  grade: 0,
  unit: 0,
  unitName: "",
  page: 0,
  image: "",
  targetLanguageItems: [
    {
      id: 0,
      name: "#1",
      current: false,
    },
  ],
  tasks: [],
  currentStep: 0,
};
