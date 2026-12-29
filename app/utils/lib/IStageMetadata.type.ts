import type { stageMetadataMap } from "./stageMetadataMap";

export type IStageName = keyof typeof stageMetadataMap;

export type IStageMetadata = (typeof stageMetadataMap)[IStageName];
