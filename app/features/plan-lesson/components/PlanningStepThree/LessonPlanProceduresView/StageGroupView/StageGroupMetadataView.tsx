import type { IStageGroupName } from "~/utils/lib";

interface Props {
  stageGroupName: IStageGroupName;
  timing: number;
}

const StageGroupMetadataView = ({ stageGroupName, timing }: Props) => {
  return (
    <tr>
      <td className="p-2">
        <p className="font-bold">{stageGroupName}</p>
        <p>({timing} minutes)</p>
      </td>
      <td className=""></td>
      <td className=""></td>
    </tr>
  );
};

export default StageGroupMetadataView;
