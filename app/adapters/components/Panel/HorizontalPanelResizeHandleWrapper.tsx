import { PanelResizeHandle } from "react-resizable-panels";

const HorizontalPanelResizeHandleWrapper = () => {
  return (
    <PanelResizeHandle className="flex items-center">
      <div className="w-1 h-20 bg-neutral-400 rounded-full"></div>
    </PanelResizeHandle>
  );
};

export default HorizontalPanelResizeHandleWrapper;
