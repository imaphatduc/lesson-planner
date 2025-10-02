const joinWithAnd = (items: string[]): string =>
  items.length === 0
    ? ""
    : items.length === 1
    ? items[0]
    : items.length === 2
    ? `${items[0]} and ${items[1]}`
    : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;

const capitalizeFirst = (str: string): string =>
  str.length > 0 ? str[0].toUpperCase() + str.slice(1) : str;

export const exampleParams = {
  characters: ["Steve Chang", "Emily Watson"],
  description:
    "they are competitors in the IYJC (International Young Journalist Competition) and Steve is at Emily's house to visit the Watson family",
  pictures: [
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
  ],
};

export const characterIntroduction = (
  characters: string[],
  description: string
) => {
  return {
    script: `Here, our class will be introduced to ${joinWithAnd(
      characters
    )}. ${capitalizeFirst(description)}.`,
  };
};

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
            question: `Who are the ${subject.addressee} in picture ${i + 1}?`,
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

console.log(pictures(exampleParams.pictures));
