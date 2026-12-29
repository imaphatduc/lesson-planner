export type IEditorContentSetter = (value: string) => void;

export type IEditorMetadata = {
  defaultValue?: string;
  contentSetter: IEditorContentSetter;
};
