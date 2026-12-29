export interface StageGroupMetadataSchema {
  color: string;
  part: "pre" | "while" | "post";
  maxTasks?: number;
}
