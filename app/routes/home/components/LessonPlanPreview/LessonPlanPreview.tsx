import { use } from "react";

import { LessonProvider, MyLessonContext } from "~/contexts";

import { PlanningStepThree } from "~/features/plan-lesson";

import EditLessonButton from "./EditLessonButton";

interface Props {
  previewingLessonId: string;
}

const LessonPlanPreview = ({ previewingLessonId }: Props) => {
  const { lessonRepository, lessonService } = use(MyLessonContext);

  return (
    <>
      <h2 className="mb-5">Lesson Plan Preview</h2>
      {previewingLessonId && (
        <>
          <EditLessonButton previewingLessonId={previewingLessonId} />

          <LessonProvider
            lessonId={previewingLessonId}
            isPreviewingLessonDefault
            lessonRepository={lessonRepository}
            lessonService={lessonService}
          >
            <PlanningStepThree />
          </LessonProvider>
        </>
      )}
    </>
  );
};

export default LessonPlanPreview;
