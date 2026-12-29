import type { PropsWithChildren } from "react";

//

import AddTabButton from "./AddTabButton";
import TabList from "./TabList";

interface ITab {
  id: number;
  name: string;
}

interface Props {
  tabs: ITab[];
  activeTabId?: number;
  setActiveTabId: (d: number) => void;
  addTab?: () => void;
  removeTab?: (id: number) => void;
}

const TabView = ({
  tabs,
  activeTabId,
  setActiveTabId,
  addTab,
  removeTab,
  children,
}: PropsWithChildren<Props>) => {
  return (
    <>
      <div className="flex items-center space-x-2 dark:bg-neutral-800 rounded-lg -skew-x-16 border-b p-1 mb-5">
        <TabList
          tabs={tabs}
          activeTabId={activeTabId}
          setActiveTabId={setActiveTabId}
          addTab={addTab}
          removeTab={removeTab}
        />

        {addTab && <AddTabButton addTab={addTab} />}
      </div>

      {children}
    </>
  );
};

export default TabView;
