import { capitalizeFirst, joinWithAnd } from "~/features/utils";

export const introduction = (characters: string[], description: string) => {
  return {
    script: `Here, our class will be introduced to ${joinWithAnd(
      characters
    )}. ${capitalizeFirst(description)}.`,
  };
};

export const exampleParams = {
  characters: ["Steve Chang", "Emily Watson"],
  description:
    "they are competitors in the IYJC (International Young Journalist Competition) and Steve is at Emily's house to visit the Watson family",
};
