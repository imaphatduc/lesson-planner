import type { ChangeEvent } from "react";

//

import SelectBox from "./SelectBox";

interface Props<IOption extends string | number> {
  name?: string;
  sectionId: string;
  options: IOption[];
  selectedOption?: IOption;
  setSelectedOption: (sectionId: string, option: IOption) => void;
  display: (option: IOption) => string;
  required?: boolean;
}

const Selection = <IOption extends string | number>({
  name,
  sectionId,
  options,
  selectedOption,
  setSelectedOption,
  display,
  required = false,
}: Props<IOption>) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();

    const selectedOption =
      typeof options[0] === "string"
        ? e.target.value
        : parseInt(e.target.value);

    setSelectedOption(sectionId, selectedOption as IOption);
  };

  return (
    <SelectBox
      name={name}
      options={options}
      defaultValue={selectedOption ?? "Pick one"}
      value={selectedOption ?? ""}
      handleChange={handleChange}
      display={display}
      required={required}
    />
  );
};

export default Selection;
