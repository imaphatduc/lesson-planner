import { useState } from "react";

import {
  HorizontalPanelGroupWrapper,
  PanelWrapper,
} from "~/adapters/components";

import { MyLessonPlanListView, LessonPlanPreview } from "./components";

export default function Homepage() {
  const [previewingLessonId, setPreviewingLessonId] = useState("");

  return (
    <HorizontalPanelGroupWrapper>
      <PanelWrapper type="book">
        <MyLessonPlanListView
          previewingLessonId={previewingLessonId}
          setPreviewingLessonId={setPreviewingLessonId}
        />
      </PanelWrapper>

      <PanelWrapper type="practice">
        <LessonPlanPreview previewingLessonId={previewingLessonId} />
      </PanelWrapper>
    </HorizontalPanelGroupWrapper>
  );
}
