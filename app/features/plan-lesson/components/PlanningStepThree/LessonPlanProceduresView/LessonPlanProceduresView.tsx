import type { RefObject } from "react";
import { use } from "react";

import type { DragEndEvent } from "@dnd-kit/core";
import { DndContext } from "@dnd-kit/core";

//

import { procedureMetadataMap } from "resources/procedures";

import type { TaskProcedureInterface } from "~/models";

import { LessonContext, MyLessonContext } from "~/contexts";

import LessonPlanProceduresColumnTemplate from "./LessonPlanProceduresColumnTemplate";
import PreStageGroupSectionList from "./PreStageGroupSectionList";
import PostStageGroupSectionList from "./PostStageGroupSectionList";
import WhileStageGroupSectionList from "./WhileStageGroupSectionList";

interface Props {
  ref?: RefObject<HTMLTableElement | null>;
}

const LessonPlanProceduresView = ({ ref }: Props) => {
  const { procedureMetadataService } = use(MyLessonContext);

  const { lesson, isPreviewingLesson, taskService } = use(LessonContext);

  const isStageGroupSectionVisible = (
    stageGroupName: string,
    targetLanguageItemId: number
  ) => {
    const tasksInStageGroup = taskService.pickAllTasksInStageGroup(
      lesson,
      targetLanguageItemId,
      procedureMetadataMap,
      procedureMetadataService,
      stageGroupName
    );

    return (
      !isPreviewingLesson ||
      (isPreviewingLesson && tasksInStageGroup.length > 0)
    );
  };

  const handleLessonPlanProcedureDragEnd = async (e: DragEndEvent) => {
    const { active, over } = e;

    const pendingProcedure = active.data.current as
      | {
          stageName: string;
          taskId: number;
          procedure: TaskProcedureInterface;
        }
      | undefined;

    const targetProcedureSlot = over?.data.current as
      | {
          stageName: string;
          taskId: number;
          procedureId?: number;
        }
      | undefined;

    if (pendingProcedure && targetProcedureSlot) {
      await taskService.moveStageProcedure(
        lesson.id,
        pendingProcedure,
        targetProcedureSlot
      );
    }
  };

  return (
    <DndContext onDragEnd={handleLessonPlanProcedureDragEnd}>
      <table ref={ref} className="border">
        <LessonPlanProceduresColumnTemplate />

        <tbody>
          <PreStageGroupSectionList lesson={lesson} />

          <WhileStageGroupSectionList
            lesson={lesson}
            isStageGroupSectionVisible={isStageGroupSectionVisible}
          />

          <PostStageGroupSectionList lesson={lesson} />

          <tr className="border-b"></tr>
        </tbody>
      </table>
    </DndContext>
  );
};

export default LessonPlanProceduresView;
