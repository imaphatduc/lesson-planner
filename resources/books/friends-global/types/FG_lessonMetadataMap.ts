export const FG_lessonMetadataMap = {
  A: {
    field: "Vocabulary",
    color: "#91268e",
  },
  B: {
    field: "Grammar",
    color: "#f78d1f",
  },
  C: {
    field: "Listening",
    color: "#c40b45",
  },
  D: {
    field: "Grammar",
    color: "#f78d1f",
  },
  E: {
    field: "Word Skills",
    color: "#932491",
  },
  F: {
    field: "Reading",
    color: "#55479e",
  },
  G: {
    field: "Speaking",
    color: "#009247",
  },
  H: {
    field: "Writing",
    color: "#2184c7",
  },
  I: {
    field: "Culture",
    color: "#046e92",
  },
} as const;

export type FG_LessonCode = keyof typeof FG_lessonMetadataMap;

export type FG_LessonField =
  (typeof FG_lessonMetadataMap)[FG_LessonCode]["field"];
