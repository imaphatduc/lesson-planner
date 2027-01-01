import type { FormEvent } from "react";
import { use, useState, useEffect } from "react";

import { useNavigate } from "react-router";
import { useLocalStorage } from "usehooks-ts";

///

import { bookMetadataMap } from "resources/books";

import {
  FormWrapper,
  HorizontalPanelGroupWrapper,
  PanelWrapper,
} from "~/adapters/components";

import { MyLessonContext } from "~/contexts";

import type { ILesson } from "~/utils/lib";

import { pendingLessonDefault } from "../lib";

import AddLessonView from "./AddLessonView";
import LessonImageUploader from "./LessonImageUploader";
import AddLessonFormSubmitButton from "./AddLessonFormSubmitButton";

function AddLessonForm() {
  const { lessonService } = use(MyLessonContext);

  const [mounted, setMounted] = useState(false);

  const [pendingLesson, setPendingLesson] = useLocalStorage<ILesson>(
    "pending-lesson",
    pendingLessonDefault
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePendingLesson = (payload: Partial<ILesson>) => {
    setPendingLesson({
      ...pendingLesson,
      ...payload,
    });
  };

  const navigate = useNavigate();

  const handleAddLessonFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await lessonService.addLesson(bookMetadataMap, pendingLesson);
    navigate(`/planning/${pendingLesson.id}`);
  };

  if (!mounted) {
    // @purpose: prevents hydration mismatch by not rendering until after mount
    return null;
  }

  return (
    <FormWrapper onSubmit={handleAddLessonFormSubmit}>
      <HorizontalPanelGroupWrapper>
        <PanelWrapper type="book">
          <LessonImageUploader
            pendingLesson={pendingLesson}
            updatePendingLesson={updatePendingLesson}
          />
        </PanelWrapper>

        <PanelWrapper type="practice">
          <div className="space-y-5">
            <AddLessonView
              pendingLesson={pendingLesson}
              updatePendingLesson={updatePendingLesson}
            />
            <AddLessonFormSubmitButton />
          </div>
        </PanelWrapper>
      </HorizontalPanelGroupWrapper>
    </FormWrapper>
  );
}

export default AddLessonForm;
