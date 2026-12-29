import AddLessonButton from "./AddLessonButton";
import MyLessonList from "./MyLessonList";

interface Props {
  previewingLessonId: string;
  setPreviewingLessonId: (d: string) => void;
}

const MyLessonPlanListView = ({
  previewingLessonId,
  setPreviewingLessonId,
}: Props) => {
  return (
    <div className="space-y-5">
      <h2 className="text-red-400">My Lesson Plans</h2>

      <AddLessonButton />

      <MyLessonList
        previewingLessonId={previewingLessonId}
        setPreviewingLessonId={setPreviewingLessonId}
      />
    </div>
  );
};

export default MyLessonPlanListView;
