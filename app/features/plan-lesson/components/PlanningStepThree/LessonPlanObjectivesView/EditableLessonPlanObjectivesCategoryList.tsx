import { use } from "react";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import type { IEditorMetadata } from "~/adapters/components";
import { editorFactory } from "~/adapters/components";

import EditableLessonPlanObjectivesCategory from "./EditableLessonPlanObjectivesCategory";

const EditableLessonPlanObjectivesCategoryList = () => {
  const { lessonService } = use(MyLessonContext);

  const {
    lesson: {
      id: lessonId,
      objectives: { knowledge, ability, behavior },
    },
  } = use(LessonContext);

  const lessonObjectivesEditorsMetadata: IEditorMetadata[] = [
    {
      defaultValue: knowledge,
      contentSetter: async (d: string) =>
        await lessonService.updateLessonObjectives(lessonId, {
          knowledge: d,
        }),
    },
    {
      defaultValue: ability,
      contentSetter: async (d: string) =>
        await lessonService.updateLessonObjectives(lessonId, { ability: d }),
    },
    {
      defaultValue: behavior,
      contentSetter: async (d: string) =>
        await lessonService.updateLessonObjectives(lessonId, {
          behavior: d,
        }),
    },
  ];

  const lessonObjectivesEditors = editorFactory(
    lessonObjectivesEditorsMetadata
  );

  const labels = ["Knowledge", "Ability", "Behavior"];

  return lessonObjectivesEditors.map(
    (editor, i) =>
      editor && (
        <EditableLessonPlanObjectivesCategory
          key={labels[i]}
          index={i}
          label={labels[i]}
          editor={editor}
          editorMetadata={lessonObjectivesEditorsMetadata[i]}
        />
      )
  );
};

export default EditableLessonPlanObjectivesCategoryList;
