import type { ILesson } from "~/utils/lib";
import type { BookMetadataMapInterface } from "~/models";

interface ImportedData {
  myLessons: ILesson[];
}

export const importBackup = async (
  file: File,

  bookMetadataMap: BookMetadataMapInterface,

  addManyLessonService: (
    bookMetadataMap: BookMetadataMapInterface,
    payload: ILesson[]
  ) => Promise<void>
) => {
  const reader = new FileReader();

  reader.onload = async (e) => {
    try {
      const result = e.target?.result;

      if (!result || typeof result !== "string") {
        throw new Error("Invalid file content.");
      }

      const importedData: ImportedData = JSON.parse(result);

      if (!importedData.myLessons) {
        throw new Error("Invalid data found in the file.");
      }

      // Insert items into DB
      await addManyLessonService(bookMetadataMap, importedData.myLessons);

      alert("Lessons imported successfully!");
    } catch (error) {
      console.error("Error importing backup:", error);
    }
  };

  reader.readAsText(file);
};
