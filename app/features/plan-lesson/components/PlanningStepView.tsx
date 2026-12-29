import { use } from "react";

//

import { LessonContext } from "~/contexts";

import { planningStepMetadataMap } from "../lib";

import PlanningStepLayout from "./PlanningStepLayout";

const PlanningStepView = () => {
  const { lesson } = use(LessonContext);

  const currentStepName = Object.keys(planningStepMetadataMap)[
    lesson.currentStep
  ];

  const currentStepData = Object.values(planningStepMetadataMap)[
    lesson.currentStep
  ];

  return (
    <PlanningStepLayout name={currentStepName}>
      {currentStepData.element}
    </PlanningStepLayout>
  );
};

export default PlanningStepView;
