import { use } from "react";
import { useParams } from "react-router";

//

import { LessonProvider, MyLessonContext } from "~/contexts";

import {
  HorizontalPanelGroupWrapper,
  PanelWrapper,
} from "~/adapters/components";

import { PlanningStepView } from "~/features/plan-lesson";

import { BookView } from "~/features/display-book";

export default function PlanningPage() {
  const { lessonId } = useParams();

  const { lessonRepository, lessonService } = use(MyLessonContext);

  return (
    lessonId && (
      <LessonProvider
        lessonId={lessonId}
        lessonRepository={lessonRepository}
        lessonService={lessonService}
      >
        <HorizontalPanelGroupWrapper>
          <PanelWrapper type="book">
            <BookView />
          </PanelWrapper>

          <PanelWrapper type="practice">
            <PlanningStepView />
          </PanelWrapper>
        </HorizontalPanelGroupWrapper>
      </LessonProvider>
    )
  );
}
