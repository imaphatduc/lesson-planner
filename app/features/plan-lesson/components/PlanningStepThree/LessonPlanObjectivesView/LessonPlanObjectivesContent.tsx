import EditableLessonPlanObjectivesCategoryList from "./EditableLessonPlanObjectivesCategoryList";

const LessonPlanObjectivesContent = () => {
  return (
    <div className="ml-5">
      <p>By the end of this lesson, the students will be able to:</p>

      <EditableLessonPlanObjectivesCategoryList />
    </div>
  );
};

export default LessonPlanObjectivesContent;
