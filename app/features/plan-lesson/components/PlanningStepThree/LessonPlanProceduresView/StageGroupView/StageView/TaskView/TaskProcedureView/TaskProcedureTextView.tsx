interface Props {
  text: string;
}

const TaskProcedureTextView = ({ text }: Props) => {
  return (
    <p
      className="prose"
      dangerouslySetInnerHTML={{
        __html: text,
      }}
    ></p>
  );
};

export default TaskProcedureTextView;
