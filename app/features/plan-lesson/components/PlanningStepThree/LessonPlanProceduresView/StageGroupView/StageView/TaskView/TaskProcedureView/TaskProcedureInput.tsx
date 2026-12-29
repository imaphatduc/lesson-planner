import type { PropsWithChildren } from "react";

//

import type { IEditor } from "~/adapters/components";
import { RichTextEditor } from "~/adapters/components";

interface Props {
  editor: IEditor;
}

const TaskProcedureInput = ({ editor, children }: PropsWithChildren<Props>) => {
  return (
    <div>
      <RichTextEditor
        editor={editor}
        className="break-words p-2 field-sizing-content w-full h-full bg-neutral-200 dark:bg-neutral-700 rounded-t-sm"
      />
      {children}
    </div>
  );
};

export default TaskProcedureInput;
