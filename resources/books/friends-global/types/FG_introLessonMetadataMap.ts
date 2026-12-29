export const FG_introLessonMetadataMap = {
  A: {
    title: "Vocabulary",
    color: "#91268e",
  },
  B: {
    title: "Grammar",
    color: "#f78d1f",
  },
  C: {
    title: "Vocabulary",
    color: "#91268e",
  },
  D: {
    title: "Grammar",
    color: "#f78d1f",
  },
} as const;

export type FG_IntroLessonCode = keyof typeof FG_introLessonMetadataMap;

export type IntroLessonField =
  (typeof FG_introLessonMetadataMap)[FG_IntroLessonCode]["title"];
