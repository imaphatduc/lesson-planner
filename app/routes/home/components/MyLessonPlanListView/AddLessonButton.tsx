import { NavLink } from "react-router";

const AddLessonButton = () => {
  return (
    <NavLink to="/add">
      <div className="rounded-md p-2 text-white bg-teal-700 hover:bg-teal-800 transition w-fit mb-5">
        Add lesson
      </div>
    </NavLink>
  );
};

export default AddLessonButton;
