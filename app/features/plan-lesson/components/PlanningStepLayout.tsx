import type { PropsWithChildren } from "react";
import { use } from "react";

//

import { LessonContext } from "~/contexts";

import { numPlanningSteps } from "../lib";

import PlanningStepIndicator from "./PlanningStepIndicator";
import UpdateCurrentStepButton from "./UpdateCurrentStepButton";
import TogglePreviewButton from "./ToggleLessonPreviewButton";

interface Props {
  name: string;
}

const PlanningStepLayout = ({ name, children }: PropsWithChildren<Props>) => {
  const { lesson } = use(LessonContext);

  return (
    <>
      <div>
        <PlanningStepIndicator currentStep={lesson.currentStep} />

        <h2>{name}</h2>

        <div className="mb-4"></div>

        <div className="flex gap-3">
          {lesson.currentStep > 0 && <UpdateCurrentStepButton axis={-1} />}
          {lesson.currentStep < numPlanningSteps - 1 ? (
            <UpdateCurrentStepButton axis={1} />
          ) : (
            <TogglePreviewButton />
          )}
        </div>
      </div>

      <div className="mb-4"></div>

      {children}

      <div className="mb-4"></div>
    </>
  );
};

export default PlanningStepLayout;
