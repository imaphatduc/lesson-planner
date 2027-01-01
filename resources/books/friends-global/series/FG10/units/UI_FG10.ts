import type { BookUnitInterface } from "~/models";

export const UI_FG10: BookUnitInterface = {
  code: "I",
  name: "Introduction",
  lessons: [
    {
      code: "A",
      page: 6,
      name: "Likes and dislikes",
      aim: "",
      numTasks: 1,
      sections: [
        {
          name: "Sports and hobbies",
        },
        {
          name: "School subjects",
        },
        {
          tag: "Speaking",
          name: "Discussing school subjects",
        },
      ],
    },
    {
      code: "B",
      page: 7,
      name: "Contrast: present simple and present continuous",
      aim: "",
      numTasks: 1,
      sections: [
        {
          name: "Present tense contrast",
        },
      ],
    },
    {
      code: "C",
      page: 8,
      name: "Describing people",
      aim: "",
      numTasks: 1,
      sections: [
        {
          name: "Describing hair",
        },
        {
          tag: "Speaking",
          name: "Describing people's clothes",
        },
      ],
    },
    {
      code: "D",
      page: 9,
      name: "Articles",
      aim: "",
      numTasks: 1,
      sections: [
        {
          name: "*a* / *an* and *the*",
        },
      ],
    },
  ],
};
