import { PPP_stageGroupMetadataMap } from "resources/procedures/ppp";

const stageGroupMetadataMap = PPP_stageGroupMetadataMap;

const stageGroupNames = Object.keys(stageGroupMetadataMap) as Array<
  keyof typeof stageGroupMetadataMap
>;

export { stageGroupMetadataMap, stageGroupNames };
