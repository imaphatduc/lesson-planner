export interface StageGroupMetadataInterface {
  color: string;
  part: "pre" | "while" | "post";
  maxTasks?: number;
}

export interface StageGroupMetadataMapInterface {
  [stageGroupName: string]: StageGroupMetadataInterface;
}
