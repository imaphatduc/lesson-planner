import { PPP_stageMetadataMap } from "resources/procedures/ppp";

const stageMetadataMap = PPP_stageMetadataMap;

const stageNames = Object.keys(stageMetadataMap) as Array<
  keyof typeof stageMetadataMap
>;

export { stageMetadataMap, stageNames };
