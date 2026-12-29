import { Plus } from "lucide-react";

interface Props {
  addTab?: () => void;
}

const AddTabButton = ({ addTab }: Props) => {
  return (
    <button
      className="skew-x-16 w-5 h-5 flex justify-center items-center rounded-full text-white bg-neutral-500 hover:bg-neutral-600"
      onClick={addTab}
    >
      <Plus size={12} />
    </button>
  );
};

export default AddTabButton;
