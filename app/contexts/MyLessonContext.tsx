import { db } from "~/adapters/lib";

import { LessonRepository } from "~/adapters/repositories";

import {
  BookMetadataService,
  LessonService,
  StageGroupMetadataService,
  StageMetadataService,
} from "~/services";

///

import type { PropsWithChildren } from "react";
import { createContext, useEffect, useMemo, useState } from "react";

import { useLocalStorage } from "usehooks-ts";

//

import { useQuery } from "~/lib";

import type {
  ILesson,
  ILessonRepository,
  ILessonService,
  IStageGroupMetadataService,
  IStageMetadataService,
} from "~/utils/lib";

interface MyLessonContextValue {
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
  bookMetadataService: BookMetadataService;
  lessonRepository: ILessonRepository;
  lessonService: ILessonService;
  stageGroupMetadataService: IStageGroupMetadataService;
  stageMetadataService: IStageMetadataService;
  myLessons: ILesson[];
}

// @ts-expect-error
export const MyLessonContext = createContext<MyLessonContextValue>({
  darkMode: false,
  setDarkMode: () => {},
  myLessons: [],
});

export const MyLessonProvider = ({ children }: PropsWithChildren) => {
  const [darkMode, setDarkMode] = useLocalStorage("dark-mode", false);
  const [mounted, setMounted] = useState(false);

  const bookMetadataService = new BookMetadataService();

  const lessonRepository: ILessonRepository = useMemo(
    () => new LessonRepository(db.MyLessons),
    []
  );

  const lessonService: ILessonService = new LessonService(lessonRepository);

  const stageGroupMetadataService: IStageGroupMetadataService =
    new StageGroupMetadataService();

  const stageMetadataService: IStageMetadataService =
    new StageMetadataService();

  const { state: myLessons, isLoading } = useQuery(lessonRepository, () =>
    lessonService.getAllLessons()
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  if (!mounted || isLoading || !myLessons) {
    // Prevent hydration mismatch by not rendering children until after mount.
    return null;
  }

  return (
    <MyLessonContext.Provider
      value={{
        darkMode,
        setDarkMode,
        bookMetadataService,
        lessonRepository,
        lessonService,
        stageGroupMetadataService,
        stageMetadataService,
        myLessons,
      }}
    >
      {children}
    </MyLessonContext.Provider>
  );
};
