import { use } from "react";

import { MyLessonContext } from "~/contexts";

import { Moon, Sun } from "lucide-react";

const ColorModeSwitcher = () => {
  const { darkMode, setDarkMode } = use(MyLessonContext);

  return (
    <button
      className="shadow-md p-2 hover:bg-neutral-300 hover:dark:bg-neutral-600 rounded-md cursor-pointer"
      onClick={() => (darkMode ? setDarkMode(false) : setDarkMode(true))}
    >
      {darkMode ? <Moon /> : <Sun />}
    </button>
  );
};

export default ColorModeSwitcher;
