import type { InputHTMLAttributes } from "react";

const Input = (props: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      {...props}
      className="w-full p-1 bg-neutral-300 disabled:bg-gray-200 dark:bg-neutral-600 disabled:dark:bg-neutral-900 rounded-md no-spinner"
    />
  );
};

export default Input;
