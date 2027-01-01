interface Props {
  disabled: boolean;
}

const AddLessonFormSubmitButton = ({ disabled }: Props) => {
  return (
    <button
      type="submit"
      className="cursor-pointer px-4 py-2 disabled:bg-gray-800 disabled:cursor-auto bg-teal-600 text-white rounded-md hover:bg-teal-700 transition"
      disabled={disabled}
    >
      Add Lesson
    </button>
  );
};

export default AddLessonFormSubmitButton;
