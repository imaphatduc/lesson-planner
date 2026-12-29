import { Minus } from "lucide-react";

interface Props<IOption extends string | number> {
  option: IOption;
  removeSelectedOption: (option: IOption) => void;
}

const RemovePracticeTaskButton = <IOption extends string | number>({
  option,
  removeSelectedOption,
}: Props<IOption>) => {
  return (
    <button
      className="border border-neutral-500 text-neutral-500 hover:text-neutral-400 rounded-full w-5 h-5 p-1 cursor-pointer flex justify-center items-center"
      onClick={() => removeSelectedOption(option)}
    >
      <Minus />
    </button>
  );
};

export default RemovePracticeTaskButton;
