import type { BookUnitInterface } from "~/models";

export const U1_SPOUT_INT: BookUnitInterface = {
  code: "1",
  name: "Identity",
  lessonGroups: [
    {
      code: "I.1",
      name: "Me and my languages",
      lessons: [
        {
          code: "V",
          page: 8,
          name: "Language",
          tasks: [],
        },
        {
          code: "R",
          page: 8,
          name: "Bilinguals: Exotic birds or everyday people?",
          tasks: [],
        },
        {
          code: "G",
          page: 9,
          name: "Question forms",
          tasks: [],
        },
        {
          code: "S",
          page: 9,
          name: "Important things",
          tasks: [],
        },
        {
          code: "W",
          page: 10,
          name: "Emails of introduction; Learn to write formal and informal emails",
          tasks: [],
        },
      ],
    },
    {
      code: "I.2",
      name: "Same or different?",
      lessons: [
        {
          code: "V",
          page: 11,
          name: "Relationships",
          tasks: [
            {
              code: "1A",
              instructions:
                "Work in pairs. Think of all the people you have talked to in the last 24 hours. What relationship do they have to you?",
            },
            {
              code: "1B",
              instructions:
                "Look at the words in the box and answer the questions.",
            },
            {
              code: "1C",
              instructions:
                "Listen to six sentences. Tick the words in the box in Exercise 1B which you hear.",
            },
            {
              code: "1D",
              instructions:
                "Six of the words have two syllables. Find the words and underline the stressed syllable. Say the words aloud, putting the stress on the correct syllable.",
            },
            {
              code: "2",
              instructions: "Work in groups. Discuss the questions.",
            },
          ],
        },
        {
          code: "L",
          page: 11,
          name: "Are men's and women's brains wired differently?",
          tasks: [],
        },
        {
          code: "S",
          page: 12,
          name: "Are men and women really different?",
          tasks: [],
        },
        {
          code: "G",
          page: 12,
          name: "Review of verb tenses",
          tasks: [],
        },
        {
          code: "V+",
          page: 13,
          name: "Collocations",
          tasks: [],
        },
        {
          code: "S",
          page: 13,
          name: "What women really think",
          tasks: [],
        },
      ],
    },
  ],
};
