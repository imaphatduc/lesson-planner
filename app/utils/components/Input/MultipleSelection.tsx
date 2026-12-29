import SelectBox from "./SelectBox";
import SelectedOptions from "./SelectedOptions";

interface Props<IOption extends string | number> {
  sectionId: string;
  options: IOption[];
  selectedOptions: IOption[];
  setSelectedOption: (sectionId: string, option: IOption) => void;
  removeSelectedOption: (option: IOption) => void;
  display: (option: IOption) => string;
  required?: boolean;
}

const MultipleSelection = <IOption extends string | number>({
  sectionId,
  options,
  selectedOptions,
  setSelectedOption,
  removeSelectedOption,
  display,
}: Props<IOption>) => {
  const defaultValue = "Pick some" as IOption;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    const selectedOption = parseInt(e.target.value);
    setSelectedOption(sectionId, selectedOption as IOption);
    e.target.value = defaultValue.toString();
  };

  return (
    <>
      <SelectBox
        options={options.filter((option) => !selectedOptions.includes(option))}
        defaultValue={defaultValue}
        handleChange={handleChange}
        display={display}
      />
      <SelectedOptions
        selectedOptions={selectedOptions}
        removeSelectedOption={removeSelectedOption}
        display={display}
      />
    </>
  );
};

export default MultipleSelection;
