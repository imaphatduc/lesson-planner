import { use } from "react";

import { useLocation } from "react-router";

//

import { LessonContext } from "~/contexts";

import LessonPlanHeading from "./LessonPlanHeading";
import { LessonPlanObjectivesView } from "./LessonPlanObjectivesView";
import { LessonPlanProceduresView } from "./LessonPlanProceduresView";
import { LessonPlanPreview } from "./LessonPlanPreview";

//

import "./fonts/EBGaramond";

const PlanningStepThree = () => {
  const { isPreviewingLesson } = use(LessonContext);

  const location = useLocation();

  return (
    <>
      {location.pathname !== "/" && isPreviewingLesson && <LessonPlanPreview />}

      <div>
        <LessonPlanHeading />
        <LessonPlanObjectivesView />
        <LessonPlanProceduresView />
      </div>
    </>
  );
};

export default PlanningStepThree;
