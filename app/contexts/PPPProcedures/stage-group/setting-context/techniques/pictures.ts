import { capitalizeFirst, joinWithAnd } from "~/features/utils";

export const pictures = (
  pictures: {
    subjects: (
      | {
          name: string;
          pronoun: string;
          addressee?: string;
          accessory?: string;
          clothes?: {
            answer: string;
            distractor?: string;
          };
          place?: string;
        }
      | {
          names: string[];
          addressee?: string;
          place?: string;
        }
    )[];
  }[]
) => {
  return pictures.map((picture, i) => {
    const questions = [];

    for (const subject of picture.subjects) {
      if ("name" in subject) {
        if (subject.accessory) {
          questions.push({
            question: `Who's the ${subject.addressee} ${
              subject.accessory && "with the " + subject.accessory
            }?`,
            answer: `${capitalizeFirst(subject.pronoun)}'s ${subject.name}.`,
          });
        }

        if (subject.clothes) {
          questions.push({
            question: `Who's the ${subject.addressee} in ${subject.clothes.answer}?`,
            answer: `${capitalizeFirst(subject.pronoun)}'s ${subject.name}.`,
          });

          if (subject.clothes.distractor) {
            questions.push({
              question: `Is ${subject.name} in ${subject.clothes.distractor}?`,
              answer: `No, ${subject.pronoun} isn't. ${capitalizeFirst(
                subject.pronoun
              )}'s in ${subject.clothes.answer}.`,
            });
          }
        }
      }

      if ("names" in subject) {
        if ("addressee" in subject) {
          questions.push({
            question: `Who are the ${subject.addressee} in Picture ${i + 1}?`,
            answer: `They are ${joinWithAnd(subject.names)}.`,
          });
        }

        if ("place" in subject) {
          questions.push({
            question: `Where are they?`,
            answer: `They are ${subject.place}.`,
          });
        }
      }
    }

    return questions;
  });
};

export const exampleParams = [
  {
    subjects: [
      {
        name: "Steve",
        pronoun: "he",
        addressee: "boy",
        accessory: "the luggage",
        clothes: {
          answer: "a green T-shirt",
          distractor: "an orange T-shirt",
        },
      },
      {
        names: ["Emily", "Katie"],
        addressee: "girls",
        place: "in the garden",
      },
    ],
  },
];

console.log(pictures(exampleParams));
