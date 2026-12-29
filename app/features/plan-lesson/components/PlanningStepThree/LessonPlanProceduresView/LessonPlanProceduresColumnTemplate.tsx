import LessonPlanProceduresColumnTitle from "./LessonPlanProceduresColumnTitle";

const LessonPlanProceduresColumnTemplate = () => {
  return (
    <>
      <colgroup>
        <col className="min-w-32 border-r" />
        <col className="w-1/2 border-r" />
        <col className="w-1/2" />
      </colgroup>

      <thead>
        <tr className="border-b">
          <th className="border-r">
            <LessonPlanProceduresColumnTitle title="STAGES" />
          </th>
          <th className="border-r">
            <LessonPlanProceduresColumnTitle title="TEACHER & STUDENTS' ACTIVITIES" />
          </th>
          <th>
            <LessonPlanProceduresColumnTitle title="CONTENT" />
          </th>
        </tr>
      </thead>
    </>
  );
};

export default LessonPlanProceduresColumnTemplate;
