import type { IEditor } from "./IEditor.type";
import type { IEditorMetadata } from "./IEditorMetadata.type";

export type { IEditor, IEditorMetadata };

import RichTextEditor from "./RichTextEditor";
import { editorFactory } from "./editorFactory";

export { RichTextEditor, editorFactory };
