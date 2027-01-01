import { bookMetadataMap, bookSeriesMap } from "resources/books";

import { Input, QuestionLayout, Selection } from "~/utils/components";
import type { PendingLesson } from "../lib";

interface Props {
  pendingLesson: PendingLesson;
  updatePendingLesson: (payload: Partial<PendingLesson>) => void;
}

const AddLessonView = ({ pendingLesson, updatePendingLesson }: Props) => {
  const bookCodes = Object.keys(bookMetadataMap);

  const bookSeries = pendingLesson.bookCode
    ? bookSeriesMap[pendingLesson.bookCode]
    : undefined;

  const bookLevels = bookSeries && bookSeries.map((book) => book.level);

  const chosenBook = pendingLesson.bookLevel
    ? bookSeries?.find((book) => book.level === pendingLesson.bookLevel)
    : undefined;

  const chosenBookUnitsCodes = chosenBook?.units.map((unit) => unit.code);

  const chosenUnit = pendingLesson.unitCode
    ? chosenBook?.units.find((unit) => unit.code === pendingLesson.unitCode)
    : undefined;

  const lessonGroups = chosenUnit?.lessonGroups && chosenUnit.lessonGroups;

  const lessonGroupsCodes =
    lessonGroups && lessonGroups.map((group) => group.code);

  const chosenLessonGroup =
    pendingLesson.groupCode && lessonGroups
      ? lessonGroups.find((group) => group.code === pendingLesson.groupCode)
      : undefined;

  const lessons = chosenLessonGroup
    ? chosenLessonGroup.lessons
    : chosenUnit?.lessons;

  const lessonsCodes = lessons
    ? lessons.map((lesson) => lesson.code)
    : undefined;

  const chosenLesson =
    pendingLesson.code &&
    lessons &&
    lessons.find((lesson) => lesson.code === pendingLesson.code);

  //

  const bookMetadata = chosenBook && bookMetadataMap[chosenBook.code];

  const lessonMetadataMap = bookMetadata && bookMetadata.lessonMetadataMap;

  return (
    <div className="space-y-5">
      <h2 className="text-red-400">Add a new lesson</h2>

      <QuestionLayout order={1} question="Book">
        <Selection
          name="book"
          sectionId="book"
          options={bookCodes}
          selectedOption={pendingLesson.bookCode ?? undefined}
          setSelectedOption={(_, bookCode) =>
            updatePendingLesson({
              bookCode,
              bookLevel: null,
              unitCode: null,
              groupCode: null,
            })
          }
          display={(bookCode) => bookMetadataMap[bookCode].name}
          required
        />
      </QuestionLayout>

      {bookLevels && (
        <QuestionLayout order={2} question="Level">
          <Selection
            name="level"
            sectionId="level"
            options={bookLevels}
            selectedOption={pendingLesson.bookLevel ?? undefined}
            setSelectedOption={(_, bookLevel) =>
              updatePendingLesson({
                bookLevel,
                unitCode: null,
                groupCode: null,
              })
            }
            display={(book) => book}
            required
          />
        </QuestionLayout>
      )}

      {chosenBook && chosenBookUnitsCodes && (
        <>
          <QuestionLayout order={3} question="Unit">
            <Selection
              name="unit"
              sectionId="unit"
              options={chosenBookUnitsCodes}
              selectedOption={pendingLesson.unitCode ?? undefined}
              setSelectedOption={(_, unitCode) =>
                updatePendingLesson({ unitCode, groupCode: null })
              }
              display={(book) => book}
              required
            />
          </QuestionLayout>
          {chosenUnit && (
            <QuestionLayout order={4} question="Unit name">
              <Input disabled value={chosenUnit.name} required />
            </QuestionLayout>
          )}
        </>
      )}

      {lessonGroups && lessonGroupsCodes && (
        <>
          <QuestionLayout order={5} question="Lesson Group">
            <Selection
              name="group"
              sectionId="group"
              options={lessonGroupsCodes}
              selectedOption={pendingLesson.groupCode ?? undefined}
              setSelectedOption={(_, groupCode) =>
                updatePendingLesson({ groupCode })
              }
              display={(book) => book}
              required
            />
          </QuestionLayout>

          {chosenLessonGroup && (
            <QuestionLayout order={6} question="Group name">
              <Input disabled value={chosenLessonGroup.name} required />
            </QuestionLayout>
          )}
        </>
      )}

      {lessons && lessonsCodes && lessonMetadataMap && (
        <QuestionLayout order={7} question="Language knowledge / skills">
          <Selection
            name="code"
            sectionId="code"
            options={lessonsCodes}
            selectedOption={pendingLesson.code ?? undefined}
            setSelectedOption={(_, code) => {
              const chosenLesson = lessons.find(
                (lesson) => lesson.code === code
              )!;

              updatePendingLesson({
                code,
                tasks: [...Array(chosenLesson.numTasks).keys()].map((id) => ({
                  id: id + 1,
                  instructions: "",
                  stageGroups: [],
                  stages: [],
                })),
              });
            }}
            display={(code) => `${code} - ${lessonMetadataMap[code].field}`}
            required
          />
        </QuestionLayout>
      )}

      {chosenLesson && (
        <>
          <QuestionLayout order={8} question="Name">
            <Input disabled value={chosenLesson.name} required />
          </QuestionLayout>

          <QuestionLayout order={9} question="Page">
            <Input disabled value={chosenLesson.page} required />
          </QuestionLayout>

          <QuestionLayout order={10} question="How many tasks">
            <Input disabled value={chosenLesson.numTasks} required />
          </QuestionLayout>

          {chosenLesson.aim && (
            <QuestionLayout order={11} question="Aim">
              <Input disabled value={chosenLesson.aim} required />
            </QuestionLayout>
          )}
        </>
      )}
    </div>
  );
};

export default AddLessonView;
