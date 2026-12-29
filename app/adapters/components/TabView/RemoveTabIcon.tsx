import { X } from "lucide-react";

//

interface Props {
  tabId: number;
  removeTab: (id: number) => void;
}

const RemoveTabIcon = ({ tabId, removeTab }: Props) => {
  return (
    <div
      className="skew-x-16 w-4 h-4 text-xs hover:bg-neutral-500 hover:text-white dark:hover:bg-neutral-700 rounded-full flex justify-center items-center"
      onClick={(e) => {
        e.stopPropagation();
        removeTab(tabId);
      }}
    >
      <X size={12} />
    </div>
  );
};

export default RemoveTabIcon;
