import type { RefObject } from "react";
import { use } from "react";

import type { DragEndEvent } from "@dnd-kit/core";
import { DndContext } from "@dnd-kit/core";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import type { IProcedure, IStageGroupName, IStageName } from "~/utils/lib";
import { stageGroupMetadataMap, stageMetadataMap } from "~/utils/lib";

import LessonPlanProceduresColumnTemplate from "./LessonPlanProceduresColumnTemplate";
import PreStageGroupSectionList from "./PreStageGroupSectionList";
import PostStageGroupSectionList from "./PostStageGroupSectionList";
import WhileStageGroupSectionList from "./WhileStageGroupSectionList";

interface Props {
  ref?: RefObject<HTMLTableElement | null>;
}

const LessonPlanProceduresView = ({ ref }: Props) => {
  const { stageGroupMetadataService, stageMetadataService } =
    use(MyLessonContext);

  const { lesson, isPreviewingLesson, taskService } = use(LessonContext);

  const isStageGroupSectionVisible = (
    stageGroupName: IStageGroupName,
    targetLanguageItemId: number
  ) => {
    const tasksInStageGroup = taskService.pickAllTasksInStageGroup(
      lesson,
      targetLanguageItemId,
      stageGroupMetadataMap,
      stageGroupMetadataService,
      stageMetadataMap,
      stageMetadataService,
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
          stageName: IStageName;
          taskId: number;
          procedure: IProcedure;
        }
      | undefined;

    const targetProcedureSlot = over?.data.current as
      | {
          stageName: IStageName;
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
          <PreStageGroupSectionList />

          <WhileStageGroupSectionList
            isStageGroupSectionVisible={isStageGroupSectionVisible}
          />

          <PostStageGroupSectionList />

          <tr className="border-b"></tr>
        </tbody>
      </table>
    </DndContext>
  );
};

export default LessonPlanProceduresView;
