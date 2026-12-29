import { use } from "react";

//

import { LessonContext } from "~/contexts";

import type { IEditor, IEditorMetadata } from "~/adapters/components";

import TaskProcedureInput from "../LessonPlanProceduresView/StageGroupView/StageView/TaskView/TaskProcedureView/TaskProcedureInput";

interface Props {
  index: number;
  label: string;
  editor: IEditor;
  editorMetadata: IEditorMetadata;
}

const EditableLessonPlanObjectivesCategory = ({
  index,
  label,
  editor,
  editorMetadata,
}: Props) => {
  const { isPreviewingLesson } = use(LessonContext);

  return (
    <div className="my-2">
      <div className="mb-1 italic">
        <span>{index + 1}.</span> <span className="font-bold">{label}</span>
      </div>

      {!isPreviewingLesson && <TaskProcedureInput editor={editor} />}

      {isPreviewingLesson && (
        <div
          className="prose"
          dangerouslySetInnerHTML={{
            __html: editorMetadata.defaultValue!,
          }}
        />
      )}
    </div>
  );
};

export default EditableLessonPlanObjectivesCategory;
