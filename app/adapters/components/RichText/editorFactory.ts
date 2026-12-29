import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";

import { useEditor } from "@tiptap/react";

//

import type { IEditor } from "./IEditor.type";
import type {
  IEditorMetadata,
  IEditorContentSetter,
} from "./IEditorMetadata.type";

export const editorFactory = (editorsMetadata: IEditorMetadata[]) => {
  const editorFactory = (
    setContent: IEditorContentSetter,
    defaultValue?: string
  ) =>
    useEditor({
      extensions: [
        StarterKit,
        // Bold,
        // Italic,
        Underline,
      ],
      content: defaultValue,
      onUpdate: ({ editor }) => setContent(editor.getHTML()),
    });

  const editors: (IEditor | null)[] = editorsMetadata.map((editorMetadata) =>
    editorFactory(editorMetadata.contentSetter, editorMetadata.defaultValue)
  );

  return editors;
};
