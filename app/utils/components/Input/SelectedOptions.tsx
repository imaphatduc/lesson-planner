import RemovePracticeTaskButton from "./RemoveSelectedOptionButton";

interface Props<IOption extends string | number> {
  selectedOptions: IOption[];
  removeSelectedOption: (option: IOption) => void;
  display: (option: IOption) => string;
}

const SelectedOptions = <IOption extends string | number>({
  selectedOptions,
  removeSelectedOption,
  display,
}: Props<IOption>) => {
  return (
    <div className="space-y-2">
      {selectedOptions.map((option) => (
        <div
          key={option}
          className="w-full p-1 border-b border-neutral-600 flex items-center gap-16"
        >
          <p>{display(option)}</p>

          <RemovePracticeTaskButton
            option={option}
            removeSelectedOption={removeSelectedOption}
          />
        </div>
      ))}
    </div>
  );
};

export default SelectedOptions;
