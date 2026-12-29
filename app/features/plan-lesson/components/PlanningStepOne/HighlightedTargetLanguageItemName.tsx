interface Props {
  targetLanguageItemName: string;
}

const HighlightedTargetLanguageItemName = ({
  targetLanguageItemName,
}: Props) => {
  return <span className="text-red-400">{targetLanguageItemName}</span>;
};

export default HighlightedTargetLanguageItemName;
