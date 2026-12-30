import type { stageMetadataMap } from "../data/stageMetadataMap";

export type IStageName = keyof typeof stageMetadataMap;

export type IStageMetadata = (typeof stageMetadataMap)[IStageName];
