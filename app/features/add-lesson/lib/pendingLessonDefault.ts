import { v4 as uuid } from "uuid";

import type { PendingLesson } from "./PendingLesson.type";

export const pendingLessonDefault: PendingLesson = {
  id: uuid(),
  code: null,
  objectives: {
    knowledge: "",
    ability: "",
    behavior: "",
  },
  bookCode: null,
  bookLevel: null,
  procedureCode: "PPP",
  unitCode: null,
  groupCode: null,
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
