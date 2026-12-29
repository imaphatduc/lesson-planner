import type { RefObject } from "react";

//

import LessonPlanObjectivesHeading from "./LessonPlanObjectivesHeading";
import LessonPlanObjectivesContent from "./LessonPlanObjectivesContent";

interface Props {
  ref?: RefObject<HTMLDivElement | null>;
}

const LessonPlanObjectivesView = ({ ref }: Props) => {
  return (
    <div ref={ref} className="space-y-3 mb-3 ml-5">
      <div>
        <LessonPlanObjectivesHeading />
        <LessonPlanObjectivesContent />
      </div>

      <div>
        <p className="font-bold">
          II. <span className="underline">TEACHING PROCEDURES</span>
        </p>
      </div>
    </div>
  );
};

export default LessonPlanObjectivesView;
