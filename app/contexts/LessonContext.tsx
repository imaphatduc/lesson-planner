import { TargetLanguageItemService, TaskService } from "~/services";

///

import type { PropsWithChildren } from "react";
import { createContext, useState } from "react";

//

import { useQuery } from "~/lib";

import type {
  ILesson,
  ILessonRepository,
  ILessonService,
  ITargetLanguageItem,
  ITargetLanguageItemService,
  ITaskService,
} from "~/utils/lib";

interface LessonContextValue {
  isPreviewingLesson: boolean;
  toggleLessonPreview: () => void;
  lesson: ILesson;
  targetLanguageItemService: ITargetLanguageItemService;
  taskService: ITaskService;
  currentTargetLanguageItem: ITargetLanguageItem | undefined;
}

// @ts-expect-error
export const LessonContext = createContext<LessonContextValue>({
  isPreviewingLesson: false,
  toggleLessonPreview: () => {},
});

interface Props {
  lessonId: string;
  lessonRepository: ILessonRepository;
  lessonService: ILessonService;
  isPreviewingLessonDefault?: boolean;
}

export const LessonProvider = ({
  lessonId,
  lessonRepository,
  lessonService,
  children,
  isPreviewingLessonDefault = false,
}: PropsWithChildren<Props>) => {
  const [isPreviewingLesson, setIsPreviewingLesson] = useState(
    isPreviewingLessonDefault
  );

  const toggleLessonPreview = () =>
    setIsPreviewingLesson((isPreviewingLesson) => !isPreviewingLesson);

  const { state: lesson, isLoading } = useQuery(lessonRepository, () =>
    lessonService.getLessonById(lessonId)
  );

  if (isLoading || !lesson) return;

  const targetLanguageItemService: ITargetLanguageItemService =
    new TargetLanguageItemService(lessonService);

  const taskService = new TaskService(lessonService);

  const currentTargetLanguageItem: ITargetLanguageItem | undefined =
    lesson.targetLanguageItems.find(
      (targetLanguageItem) => targetLanguageItem.current
    );

  return (
    <LessonContext.Provider
      value={{
        isPreviewingLesson,
        toggleLessonPreview,
        lesson,
        targetLanguageItemService,
        taskService,
        currentTargetLanguageItem,
      }}
    >
      {children}
    </LessonContext.Provider>
  );
};
