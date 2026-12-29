export interface StageGroupMetadata {
  color: string;
  part: "pre" | "while" | "post";
  maxTasks?: number;
}

export interface StageGroupMetadataMap {
  [stageGroupName: string]: StageGroupMetadata;
}
