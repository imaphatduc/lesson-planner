export interface LessonMetadataInterface {
  field: string;
  color: string;
}

export interface LessonMetadataMapInterface {
  [code: string]: LessonMetadataInterface;
}
