import { bookMetadataMap } from "./bookMetadataMap";

export type BookMetadataMapInterface = typeof bookMetadataMap;

export type BookMetadataInterface =
  BookMetadataMapInterface[keyof typeof bookMetadataMap];

export type BookCode = keyof typeof bookMetadataMap;
