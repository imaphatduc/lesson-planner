interface Props {
  title: string;
}

const LessonPlanProceduresColumnTitle = ({ title }: Props) => {
  return <div className="font-bold p-2">{title}</div>;
};

export default LessonPlanProceduresColumnTitle;
