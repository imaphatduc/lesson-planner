import { PlanningStepOne } from "../components/PlanningStepOne";
import { PlanningStepTwo } from "../components/PlanningStepTwo";
import { PlanningStepThree } from "../components/PlanningStepThree";

export const planningStepMetadataMap = {
  "Analyze the objectives": {
    element: <PlanningStepOne />,
  },
  "Analyze the procedures": {
    element: <PlanningStepTwo />,
  },
  "Complete the lesson plan": {
    element: <PlanningStepThree />,
  },
};

export const planningStepNames = Object.keys(planningStepMetadataMap);

export const numPlanningSteps = planningStepNames.length;
