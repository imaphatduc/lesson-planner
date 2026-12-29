import { use } from "react";

import { MyLessonContext } from "~/contexts";

import { backup, importBackup } from "../api";

import { lessonMetadataMap } from "~/utils/lib";
import { FileUploader } from "~/utils/components";

const BackupView = () => {
  const { myLessons, lessonService } = use(MyLessonContext);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      await importBackup(
        file,
        lessonMetadataMap,
        (lessonMetadataMap, payload) =>
          lessonService.addManyLesson(lessonMetadataMap, payload)
      );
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
