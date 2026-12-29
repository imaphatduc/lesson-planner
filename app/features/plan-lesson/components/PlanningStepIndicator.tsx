import { numPlanningSteps } from "../lib";

interface Props {
  currentStep: number;
}

const PlanningStepIndicator = ({ currentStep }: Props) => {
  const pastCellStyles =
    "w-4 h-4 bg-green-400 rounded-full flex justify-center items-center mx-auto mb-3 text-sm text-black lg:w-8 lg:h-8";
  const currentCellStyles =
    "w-4 h-4 text-black bg-neutral-100 dark:text-green-400 dark:bg-neutral-800 rounded-full flex justify-center items-center mx-auto mb-3 text-sm text-black lg:w-8 lg:h-8 border-2 border-green-400";
  const nextCellStyles =
    "w-4 h-4 text-black bg-neutral-100 dark:text-white dark:bg-neutral-900 rounded-full flex justify-center items-center mx-auto mb-3 text-sm lg:w-8 lg:h-8";
  const pastProgressStyles =
    "flex w-full relative after:content-[''] after:w-full after:h-2 after:bg-green-500 after:inline-block after:absolute lg:after:top-3 after:top-2 after:left-3";
  const nextProgressStyles =
    "flex w-full relative after:content-[''] after:w-full after:h-2 dark:after:bg-neutral-900 after:inline-block after:absolute lg:after:top-3 after:top-2 after:left-3";
  const maxProgressStyles = "flex w-full relative";

  const planningStepsIndexIncremented = [...Array(numPlanningSteps).keys()];

  const getLastPlanningStepStyles = (planningStep: number) => {
    return [
      maxProgressStyles,
      planningStep === currentStep ? currentCellStyles : nextCellStyles,
    ];
  };

  const getPlanningStepStyles = (planningStep: number) => {
    if (planningStep === numPlanningSteps - 1) {
      return getLastPlanningStepStyles(planningStep);
    }

    if (planningStep < currentStep) {
      return [pastProgressStyles, pastCellStyles];
    } else if (planningStep === currentStep) {
      return [nextProgressStyles, currentCellStyles];
    } else {
      return [nextProgressStyles, nextCellStyles];
    }
  };

  return (
    <ol className="flex items-center w-full text-xs text-gray-900 font-medium sm:text-base">
      {planningStepsIndexIncremented.map((i) => (
        <li key={i} className={getPlanningStepStyles(i)[0]}>
          <div className="block whitespace-nowrap z-10">
            <span className={getPlanningStepStyles(i)[1]}>{i + 1}</span>
          </div>
        </li>
      ))}
    </ol>
  );
};

export default PlanningStepIndicator;
