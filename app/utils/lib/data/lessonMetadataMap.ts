import { FG_lessonMetadataMap } from "resources/books/friends-global";

const lessonMetadataMap = FG_lessonMetadataMap;

const lessonCodes = Object.keys(lessonMetadataMap) as Array<
  keyof typeof lessonMetadataMap
>;

export { lessonMetadataMap, lessonCodes };
