import { motion } from "motion/react";

//

import RemoveTabIcon from "./RemoveTabIcon";

interface ITab {
  id: number;
  name: string;
}

interface Props {
  numTabs: number;
  tab: ITab;
  activeTabId?: number;
  setActiveTabId: (d: number) => void;
  addTab?: () => void;
  removeTab?: (id: number) => void;
}

const Tab = ({
  numTabs,
  tab,
  activeTabId,
  setActiveTabId,
  addTab,
  removeTab,
}: Props) => {
  return (
    <motion.div
      key={tab.id}
      className={`flex items-center space-x-2 px-4 py-1 rounded-lg cursor-pointer transition-all duration-300 shadow-sm border ${
        tab.id === activeTabId
          ? "bg-neutral-300 dark:bg-neutral-500 border-transparent"
          : "bg-neutral-200 dark:bg-neutral-700 border-transparent hover:bg-neutral-400 dark:hover:bg-neutral-600"
      }`}
      onClick={() => setActiveTabId(tab.id)}
      layout
    >
      <span className="skew-x-16">{tab.name}</span>

      {numTabs > 1 && addTab && removeTab && (
        <RemoveTabIcon tabId={tab.id} removeTab={removeTab} />
      )}
    </motion.div>
  );
};

export default Tab;
