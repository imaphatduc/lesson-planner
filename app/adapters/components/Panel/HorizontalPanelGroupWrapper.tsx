import type { ReactElement } from "react";

import { PanelGroup } from "react-resizable-panels";
import HorizontalPanelResizeHandleWrapper from "./HorizontalPanelResizeHandleWrapper";

interface Props {
  children: ReactElement[];
}

const HorizontalPanelGroupWrapper = ({ children }: Props) => {
  if (children.length !== 2) return;

  return (
    <PanelGroup direction="horizontal">
      {children[0]}
      <HorizontalPanelResizeHandleWrapper />
      {children[1]}
    </PanelGroup>
  );
};

export default HorizontalPanelGroupWrapper;
