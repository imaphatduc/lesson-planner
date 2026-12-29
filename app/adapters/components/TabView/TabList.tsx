import Tab from "./Tab";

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

const TabList = ({
  tabs,
  activeTabId,
  setActiveTabId,
  addTab,
  removeTab,
}: Props) => {
  return (
    <>
      {tabs.map((tab) => (
        <Tab
          key={tab.id}
          numTabs={tabs.length}
          tab={tab}
          activeTabId={activeTabId}
          setActiveTabId={setActiveTabId}
          addTab={addTab}
          removeTab={removeTab}
        />
      ))}
    </>
  );
};

export default TabList;
