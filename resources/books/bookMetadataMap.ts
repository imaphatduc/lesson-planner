import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
} from "~/models";

import { FG_lessonMetadataMap } from "./friends-global";

export const bookMetadataMap: BookMetadataMapInterface<LessonMetadataMapInterface> =
  {
    FG: {
      name: "Friends Global",
      lessonMetadataMap: FG_lessonMetadataMap,
    },
  };
