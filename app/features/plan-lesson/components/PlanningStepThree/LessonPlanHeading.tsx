import type { RefObject } from "react";
import { use } from "react";

//

import { LessonContext } from "~/contexts";

import { lessonMetadataMap } from "~/utils/lib";

interface Props {
  ref?: RefObject<HTMLDivElement | null>;
}

const LessonPlanHeading = ({ ref }: Props) => {
  const { lesson } = use(LessonContext);

  return (
    <div ref={ref} className="w-full text-center pb-5">
      <h1 className="mb-6">LESSON PLAN</h1>

      <h2 className="mb-2 uppercase">
        <span className="underline">UNIT {lesson.unit}</span>: {lesson.unitName}
      </h2>

      <h3 className="italic">
        Part {lesson.code} – {lessonMetadataMap[lesson.code].field}:{" "}
        {lesson.name}
      </h3>

      <p className="italic">(page {lesson.page})</p>
    </div>
  );
};

export default LessonPlanHeading;
