import { use } from "react";

import { backup, importBackup } from "~/db";
import { MyLessonsContext } from "~/contexts/MyLessonsContext/MyLessonsContext";
import { FileUploader } from "~/utils/components/FileUploader";

const BackupView = () => {
  const { myLessons, getLabel } = use(MyLessonsContext);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      importBackup(file, myLessons, getLabel);
    }
  };

  return (
    <>
      <FileUploader
        inputId="import-data"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      >
        Import
      </FileUploader>

      <button
        className="p-2 text-white bg-neutral-700 rounded-sm hover:bg-neutral-800 cursor-pointer transition"
        onClick={async () => await backup(myLessons)}
      >
        Export
      </button>
    </>
  );
};

export default BackupView;
