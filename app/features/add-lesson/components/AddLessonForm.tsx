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

import { pendingLessonDefault, type PendingLesson } from "../lib";

import AddLessonView from "./AddLessonView";
import LessonImageUploader from "./LessonImageUploader";
import AddLessonFormSubmitButton from "./AddLessonFormSubmitButton";

function AddLessonForm() {
  const { lessonService } = use(MyLessonContext);

  const [mounted, setMounted] = useState(false);

  const [pendingLesson, setPendingLesson] = useLocalStorage<PendingLesson>(
    "pending-lesson",
    pendingLessonDefault
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePendingLesson = (payload: Partial<PendingLesson>) => {
    setPendingLesson({
      ...pendingLesson,
      ...payload,
    });
  };

  const navigate = useNavigate();

  const handleAddLessonFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { code, bookCode, bookLevel, unitCode, groupCode } = pendingLesson;
    if (
      code === null ||
      bookCode === null ||
      bookLevel === null ||
      unitCode === null
    ) {
      e.currentTarget.reportValidity();
      return;
    }

    await lessonService.addLesson(bookMetadataMap, {
      ...pendingLesson,
      code,
      bookCode,
      bookLevel,
      unitCode,
      groupCode: groupCode ?? undefined,
    });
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
            <AddLessonFormSubmitButton
              disabled={
                !pendingLesson.code ||
                !pendingLesson.bookLevel ||
                !pendingLesson.unitCode
              }
            />
          </div>
        </PanelWrapper>
      </HorizontalPanelGroupWrapper>
    </FormWrapper>
  );
}

export default AddLessonForm;
