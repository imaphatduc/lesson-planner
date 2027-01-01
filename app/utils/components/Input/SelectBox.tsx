import type { ReactEventHandler } from "react";

interface Props<IOption extends string | number> {
  name?: string;
  options: IOption[];
  defaultValue: IOption | string;
  value?: IOption | "";
  handleChange: ReactEventHandler<HTMLSelectElement>;
  display: (option: IOption) => string;
  required?: boolean;
}

const SelectBox = <IOption extends string | number>({
  name,
  options,
  defaultValue,
  value,
  handleChange,
  display,
  required = false,
}: Props<IOption>) => {
  return (
    <div className="form-control w-full bg-neutral-300 dark:bg-neutral-600 rounded-t-md">
      <select
        name={name}
        className="select select-bordered w-full py-1"
        {...(value === undefined ? { defaultValue } : { value })}
        onChange={handleChange}
        required={required}
      >
        <option
          value={value === undefined ? undefined : ""}
          className="bg-neutral-400 dark:bg-neutral-600"
          disabled
        >
          {typeof defaultValue === "number"
            ? display(defaultValue)
            : defaultValue}
        </option>

        {options.map((option, i) => (
          <option
            key={i}
            className="bg-neutral-300 dark:bg-neutral-600"
            value={option}
          >
            {display(option)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectBox;
