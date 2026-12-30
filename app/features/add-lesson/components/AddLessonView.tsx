import type { ILesson } from "~/utils/lib";
import { bookMetadataMap } from "~/models";

import { Input, QuestionLayout, Selection } from "~/utils/components";

interface Props {
  pendingLesson: ILesson;
  updatePendingLesson: (payload: Partial<ILesson>) => void;
}

const AddLessonView = ({ pendingLesson, updatePendingLesson }: Props) => {
  const bookCodes = Object.keys(bookMetadataMap) as Array<
    keyof typeof bookMetadataMap
  >;

  const lessonMetadataMap =
    bookMetadataMap[pendingLesson.book].lessonMetadataMap;

  const lessonCodes = Object.keys(lessonMetadataMap) as Array<
    keyof typeof lessonMetadataMap
  >;

  return (
    <div className="space-y-5">
      <h2 className="text-red-400">Add a new lesson</h2>

      <QuestionLayout order={1} question="Name">
        <Input
          onChange={(e) => updatePendingLesson({ name: e.target.value })}
          required
        />
      </QuestionLayout>

      {lessonCodes.length > 0 && (
        <QuestionLayout order={2} question="Language knowledge / skills">
          <Selection
            name="code"
            sectionId="code"
            options={lessonCodes}
            setSelectedOption={(_, code) => updatePendingLesson({ code })}
            display={(code) =>
              `${code} - ${lessonMetadataMap[code].field}`
            }
            required
          />
        </QuestionLayout>
      )}

      <QuestionLayout order={3} question="How many tasks">
        <Input
          type="number"
          onChange={(e) =>
            updatePendingLesson({
              tasks: [...Array(parseInt(e.target.value)).keys()].map((id) => ({
                id: id + 1,
                instructions: "",
                stageGroups: [],
                stages: [],
              })),
            })
          }
          required
        />
      </QuestionLayout>

      <QuestionLayout order={4} question="Objectives">
        <Input
          onChange={(e) =>
            updatePendingLesson({
              objectives: {
                book: e.target.value,
                knowledge: "",
                ability: "",
                behavior: "",
              },
            })
          }
          required
        />
      </QuestionLayout>

      <QuestionLayout order={5} question="Book">
        <Selection
          name="book"
          sectionId="book"
          options={bookCodes}
          selectedOption={bookCodes[0]}
          setSelectedOption={(_, book) => updatePendingLesson({ book })}
          display={(book) => book}
          required
        />
      </QuestionLayout>

      <QuestionLayout order={6} question="Grade">
        <Input
          name="grade"
          type="number"
          onChange={(e) =>
            updatePendingLesson({
              grade: parseInt(e.target.value),
            })
          }
          required
        />
      </QuestionLayout>

      <QuestionLayout order={7} question="Unit">
        <Input
          name="unit"
          type="number"
          onChange={(e) =>
            updatePendingLesson({
              unit: parseInt(e.target.value),
            })
          }
          required
        />
      </QuestionLayout>

      <QuestionLayout order={8} question="Unit name">
        <Input
          onChange={(e) =>
            updatePendingLesson({
              unitName: e.target.value,
            })
          }
          required
        />
      </QuestionLayout>

      <QuestionLayout order={9} question="Page">
        <Input
          type="number"
          onChange={(e) =>
            updatePendingLesson({
              page: parseInt(e.target.value),
            })
          }
          required
        />
      </QuestionLayout>
    </div>
  );
};

export default AddLessonView;
