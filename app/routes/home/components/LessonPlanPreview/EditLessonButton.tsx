import { NavLink } from "react-router";

interface Props {
  previewingLessonId: string;
}

const EditLessonButton = ({ previewingLessonId }: Props) => {
  return (
    <NavLink to={`/planning/${previewingLessonId}`}>
      <div className="rounded-md p-2 text-white bg-teal-700 hover:bg-teal-800 transition w-fit mb-5">
        Edit
      </div>
    </NavLink>
  );
};

export default EditLessonButton;
