interface Props {
  openTaskInstructionsEditingView: () => void;
}

const OpenTaskInstructionsEditingViewButton = ({
  openTaskInstructionsEditingView,
}: Props) => {
  return (
    <button
      className="mx-2 font-normal transition bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-600 dark:hover:bg-neutral-700 p-1 rounded-sm cursor-pointer"
      onClick={openTaskInstructionsEditingView}
    >
      Add instructions
    </button>
  );
};

export default OpenTaskInstructionsEditingViewButton;
