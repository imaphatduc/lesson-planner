import { bookMetadataMap } from "resources/books";

import type { ILesson } from "~/utils/lib";

interface Props {
  lesson: ILesson;
  previewingLessonId: string;
  setPreviewingLessonId: (d: string) => void;
}

const MyLesson = ({
  lesson,
  previewingLessonId,
  setPreviewingLessonId,
}: Props) => {
  const lessonMetadataMap = bookMetadataMap[lesson.bookCode].lessonMetadataMap;

  return (
    <li
      key={lesson.id}
      className={
        lesson.id === previewingLessonId
          ? "list-disc border-l-4 border-teal-500 px-3"
          : "list-disc"
      }
    >
      <p className="text-xs">
        {lesson.bookCode} {lesson.grade}
        {" | "}
        <span className="text-orange-300">
          {lessonMetadataMap[lesson.code].field}
        </span>
      </p>

      <p
        className="hover:underline underline-offset-4 cursor-pointer"
        onClick={() => setPreviewingLessonId(lesson.id)}
      >
        {lesson.unit}
        {lesson.code} - {lesson.name} {lesson.no && `(${lesson.no})`}
      </p>
    </li>
  );
};

export default MyLesson;
