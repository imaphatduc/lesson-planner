export const PPP_stageGroupMetadataMap = {
  "Lead-in": {
    color: "text-blue-600 dark:text-blue-300",
    part: "pre",
  },
  "Setting context": {
    color: "text-pink-600 dark:text-pink-300",
    part: "while",
  },
  Presentation: {
    color: "text-yellow-600 dark:text-yellow-300",
    part: "while",
    maxTasks: 1,
  },
  Practice: {
    color: "text-purple-600 dark:text-purple-300",
    part: "while",
  },
  Production: {
    color: "text-green-600 dark:text-green-300",
    part: "post",
  },
} as const;
