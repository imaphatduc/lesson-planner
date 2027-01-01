import type {
  BookMetadataMapInterface,
  LessonMetadataMapInterface,
} from "~/models";

import { FG_lessonMetadataMap } from "./friends-global";
import { SPOUT_lessonMetadataMap } from "./speakout";

export const bookMetadataMap: BookMetadataMapInterface<LessonMetadataMapInterface> =
  {
    FG: {
      name: "Friends Global",
      lessonMetadataMap: FG_lessonMetadataMap,
    },
    SPOUT: {
      name: "Speakout",
      lessonMetadataMap: SPOUT_lessonMetadataMap,
      areLessonsGrouped: true,
    },
  };
