import { use } from "react";

import { MyLessonContext } from "~/contexts";

import MyLesson from "./MyLesson";

interface Props {
  previewingLessonId: string;
  setPreviewingLessonId: (d: string) => void;
}

const MyLessonList = ({ previewingLessonId, setPreviewingLessonId }: Props) => {
  const { myLessons } = use(MyLessonContext);

  return (
    <ul className="ml-5 space-y-3">
      {myLessons.map((lesson) => (
        <MyLesson
          key={lesson.id}
          lesson={lesson}
          previewingLessonId={previewingLessonId}
          setPreviewingLessonId={setPreviewingLessonId}
        />
      ))}
    </ul>
  );
};

export default MyLessonList;
