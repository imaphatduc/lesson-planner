import type { LessonService } from "./LessonService";

import type { ProcedureMetadataService } from "./ProcedureMetadataService";

import type {
  Lesson,
  LessonMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
  TaskProcedureInterface,
  TaskStageInterface,
  TaskStageGroupInterface,
  ProcedureMetadataMapInterface,
  BookMetadataMapInterface,
} from "~/models";
import { Task } from "~/models";

export class TaskService<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IBookMetadataMapInterface extends BookMetadataMapInterface<ILessonMetadataMapInterface>,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>,
  IProcedureMetadataMapInterface extends ProcedureMetadataMapInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >
> {
  private lessonService: LessonService<
    ILessonMetadataMapInterface,
    IBookMetadataMapInterface,
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface,
    IProcedureMetadataMapInterface
  >;

  constructor(
    lessonService: LessonService<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) {
    this.lessonService = lessonService;
  }

  //
  // (R)ETRIEVE
  //

  pickAllTasksInStageGroup(
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,
    targetLanguageItemId: number,

    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureMetadataService: ProcedureMetadataService<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,

    stageGroupName: keyof IStageGroupMetadataMapInterface
  ) {
    const { currentStep, tasks, procedureCode } = lesson;

    if (currentStep >= 2) {
      const filteredTasks = tasks.filter((task) =>
        task.stages.some((stage) => {
          const stageMetadata =
            procedureMetadataService.pickStageMetadataByName(
              procedureMetadataMap,
              procedureCode,
              stage.name
            );

          if (!stageMetadata) return;

          return (
            stage.targetLanguageItemId === targetLanguageItemId &&
            stageMetadata.groupName === stageGroupName
          );
        })
      );

      return filteredTasks;
    }

    const filteredTasks = tasks.filter((task) =>
      task.stageGroups.some((group) => {
        const stageGroupMetadata =
          procedureMetadataService.pickStageGroupMetadataByName(
            procedureMetadataMap,
            procedureCode,
            group.name.toString()
          );

        if (!stageGroupMetadata) return;

        const isForTheTargetLanguageItem =
          stageGroupMetadata.part === "while"
            ? group.targetLanguageItemId === targetLanguageItemId
            : true;

        return isForTheTargetLanguageItem && group.name === stageGroupName;
      })
    );

    return filteredTasks;
  }

  pickAllTasksSuitableForStageGroup(
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,
    targetLanguageItemId: number
  ) {
    const { tasks } = lesson;

    const suitableTasks = tasks.filter((task) =>
      this.__isTargetLanguageItemSuitableForTask(task, targetLanguageItemId)
    );

    return suitableTasks;
  }

  pickAllTasksInStage(
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,
    targetLanguageItemId: number,

    stageName: keyof IStageMetadataMapInterface
  ) {
    const { tasks } = lesson;

    return tasks.filter((task) =>
      this.__isTaskInStageStrict(task, targetLanguageItemId, stageName)
    );
  }

  //
  // (U)PDATE
  //

  async updateTask(
    lessonId: string,
    taskId: number,
    payload: Partial<
      Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>
    >
  ) {
    const lesson = await this.lessonService.getLessonById(lessonId);
    if (!lesson) return;

    const updatedLesson = await this.lessonService.updateLesson(lessonId, {
      tasks: lesson.tasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            ...payload,
          };
        }

        return task;
      }),
    });

    return updatedLesson;
  }

  async updateTaskInstructions(
    lessonId: string,
    taskId: number,
    instructions: string
  ) {
    return await this.updateTask(lessonId, taskId, {
      instructions,
    });
  }

  async updateStageTiming(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    timing: number
  ) {
    return await this.__updateStage(lessonId, taskId, stageName, { timing });
  }

  async moveTaskIntoStageGroup(
    lessonId: string,
    targetLanguageItemId: number,
    taskId: number,
    stageGroupName: keyof IStageGroupMetadataMapInterface
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    if (!this.__isTargetLanguageItemSuitableForTask(task, targetLanguageItemId))
      return;

    if (this.__isTaskInStageGroup(task, targetLanguageItemId, stageGroupName))
      return;

    return await this.__addStageGroup(lessonId, taskId, {
      name: stageGroupName,
      targetLanguageItemId,
    });
  }

  async moveTaskIntoStage(
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,
    targetLanguageItemId: number,
    taskId: number,

    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureMetadataService: ProcedureMetadataService<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,

    stageName: keyof IStageMetadataMapInterface
  ) {
    const { id: lessonId, procedureCode } = lesson;

    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    const stageMetadata = procedureMetadataService.pickStageMetadataByName(
      procedureMetadataMap,
      procedureCode,
      stageName
    );
    if (!stageMetadata) return;

    const stageGroupMetadata = procedureMetadataService.pickStageGroupMetadata(
      procedureMetadataMap,
      procedureCode,
      stageMetadata
    );
    if (!stageGroupMetadata) return;

    if (stageGroupMetadata.part === "while") {
      if (this.__isTaskInStageStrict(task, targetLanguageItemId, stageName)) {
        return;
      }

      return await this.__addStage(lessonId, taskId, {
        name: stageName,
        targetLanguageItemId,
        timing: 0,
        procedures: [],
      });
    }

    if (this.__isTaskInStage(task, stageName)) return;

    return await this.__addStage(lessonId, taskId, {
      name: stageName,
      targetLanguageItemId,
      timing: 0,
      procedures: [],
    });
  }

  async moveTaskOutOfStageGroup(
    lessonId: string,
    targetLanguageItemId: number,
    taskId: number,
    stageGroupName: keyof IStageGroupMetadataMapInterface
  ) {
    return await this.__filterStageGroups(
      lessonId,
      taskId,
      (stageGroup) =>
        !this.__stageGroupConditionsStrict(
          targetLanguageItemId,
          stageGroupName
        )(stageGroup)
    );
  }

  async moveTaskOutOfStage(
    lesson: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,
    targetLanguageItemId: number,
    taskId: number,

    procedureMetadataMap: IProcedureMetadataMapInterface,
    procedureMetadataService: ProcedureMetadataService<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >,

    stageName: keyof IStageMetadataMapInterface
  ) {
    const { id: lessonId, procedureCode } = lesson;

    const stageGroupMetadataMap =
      procedureMetadataMap[procedureCode].stageGroupMetadataMap;
    const stageMetadataMap =
      procedureMetadataMap[procedureCode].stageMetadataMap;

    const stageMetadata = procedureMetadataService.pickStageMetadataByName(
      procedureMetadataMap,
      procedureCode,
      stageName
    );
    if (!stageMetadata) return;

    const stageGroupMetadata = procedureMetadataService.pickStageGroupMetadata(
      procedureMetadataMap,
      procedureCode,
      stageMetadata
    );
    if (!stageGroupMetadata) return;

    if (stageGroupMetadata.part === "while") {
      return await this.__filterStages(
        lessonId,
        taskId,
        (stage) => !this.__stageConditions(stageName)(stage)
      );
    }

    return await this.__filterStages(
      lessonId,
      taskId,
      (stage) =>
        !this.__stageConditionsStrict(targetLanguageItemId, stageName)(stage)
    );
  }

  async addStageProcedure(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    payload: TaskProcedureInterface
  ) {
    const stage = await this.getStageByName(lessonId, taskId, stageName);
    if (!stage) return;

    const id = stage.procedures.reduce((max, p) => Math.max(p.id, max), 0) + 1;

    return await this.__updateStage(lessonId, taskId, stageName, {
      procedures: [
        ...stage.procedures,
        {
          ...payload,
          id,
        },
      ],
    });
  }

  async addStageProcedureInPlace(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    procedureId: number,
    payload: TaskProcedureInterface
  ) {
    const stage = await this.getStageByName(lessonId, taskId, stageName);
    if (!stage) return;

    let index = stage.procedures.findIndex((p) => p.id === procedureId);

    if (index === -1) {
      return stage;
    }

    return await this.__updateStage(lessonId, taskId, stageName, {
      procedures: [
        ...stage.procedures.slice(0, index),

        {
          ...payload,
          id: procedureId,
        },

        ...stage.procedures.slice(index).map((procedure) => ({
          ...procedure,
          id: procedure.id + 1,
        })),
      ],
    });
  }

  async editStageProcedure(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    procedureId: number,
    payload: Partial<TaskProcedureInterface>
  ) {
    const procedure = await this.getProcedureById(
      lessonId,
      taskId,
      stageName,
      procedureId
    );
    if (!procedure) return;

    return await this.__updateStageProcedure(
      lessonId,
      taskId,
      stageName,
      procedureId,
      {
        ...procedure,

        ...(payload.activities && payload.activities.length > 0
          ? { activities: payload.activities }
          : {}),

        ...(payload.content && payload.content.length > 0
          ? { content: payload.content }
          : {}),
      }
    );
  }

  async moveStageProcedure(
    lessonId: string,
    pendingProcedure: {
      taskId: number;
      stageName: keyof IStageMetadataMapInterface;
      procedure: TaskProcedureInterface;
    },
    targetProcedureSlot: {
      taskId: number;
      stageName: keyof IStageMetadataMapInterface;
      procedureId?: number;
    }
  ) {
    if (
      pendingProcedure.stageName === targetProcedureSlot.stageName &&
      pendingProcedure.taskId === targetProcedureSlot.taskId &&
      pendingProcedure.procedure.id === targetProcedureSlot.procedureId
    ) {
      return;
    }

    const targetStage = await this.getStageByName(
      lessonId,
      targetProcedureSlot.taskId,
      targetProcedureSlot.stageName
    );
    if (!targetStage) return;

    await this.removeStageProcedure(
      lessonId,
      pendingProcedure.taskId,
      pendingProcedure.stageName,
      pendingProcedure.procedure.id
    );

    let index = targetStage.procedures.findIndex(
      (p) => p.id === targetProcedureSlot.procedureId
    );

    if (index === -1) {
      index =
        targetStage.procedures.reduce((max, p) => Math.max(p.id, max), 0) + 1;
    }

    return await this.__updateStage(
      lessonId,
      targetProcedureSlot.taskId,
      targetProcedureSlot.stageName,
      {
        procedures: [
          ...targetStage.procedures.slice(0, index),

          {
            ...pendingProcedure.procedure,
            id: index,
          },

          ...targetStage.procedures.slice(index).map((p) => ({
            ...p,
            id: p.id + 1,
          })),
        ],
      }
    );
  }

  //
  // (D)ELETE
  //

  async removeStageProcedure(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    procedureId: number
  ) {
    const stage = await this.getStageByName(lessonId, taskId, stageName);
    if (!stage) return;

    return await this.__updateStage(lessonId, taskId, stageName, {
      procedures: stage.procedures.filter(
        (procedure) => procedure.id !== procedureId
      ),
    });
  }

  //
  // UTILS
  //

  private __isTaskInStageGroup(
    task: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>,
    targetLanguageItemId: number,
    stageGroupName: keyof IStageGroupMetadataMapInterface
  ) {
    return task.stageGroups.some(
      this.__stageGroupConditionsStrict(targetLanguageItemId, stageGroupName)
    );
  }

  private __isTaskInStageStrict(
    task: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>,
    targetLanguageItemId: number,
    stageName: keyof IStageMetadataMapInterface
  ) {
    return task.stages.some(
      this.__stageConditionsStrict(targetLanguageItemId, stageName)
    );
  }

  private __isTaskInStage(
    task: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>,
    stageName: keyof IStageMetadataMapInterface
  ) {
    return task.stages.some(this.__stageConditions(stageName));
  }

  private __isTargetLanguageItemSuitableForTask(
    task: Task<IStageGroupMetadataMapInterface, IStageMetadataMapInterface>,
    targetLanguageItemId: number
  ) {
    return (
      task.stageGroups.length === 0 ||
      task.stageGroups.some(
        (group) => group.targetLanguageItemId === targetLanguageItemId
      )
    );
  }

  private async __addStageGroup(
    lessonId: string,
    taskId: number,
    payload: TaskStageGroupInterface<IStageGroupMetadataMapInterface>
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    return await this.updateTask(lessonId, taskId, {
      stageGroups: [...task.stageGroups, payload],
    });
  }

  private async __addStage(
    lessonId: string,
    taskId: number,
    payload: TaskStageInterface<
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    return await this.updateTask(lessonId, taskId, {
      stages: [...task.stages, payload],
    });
  }

  async getTaskById(lessonId: string, taskId: number) {
    const lesson = await this.lessonService.getLessonById(lessonId);
    if (!lesson) return;

    const tasks = lesson.tasks;
    const task = tasks.find((task) => task.id === taskId);
    if (!task) {
      alert(`There is no task #${taskId}`);
      return;
    }
    return task;
  }

  async getStageByName(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    const stage = task.stages.find((stage) => stage.name === stageName);
    if (!stage) {
      alert(`There is no stage #${stageName.toString()}`);
      return;
    }
    return stage;
  }

  async getProcedureById(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    procedureId: number
  ) {
    const stage = await this.getStageByName(lessonId, taskId, stageName);
    if (!stage) return;

    const procedure = stage.procedures.find(
      (procedure) => procedure.id === procedureId
    );
    if (!procedure) {
      alert(`There is no procedure #${procedureId}`);
      return;
    }
    return procedure;
  }

  private async __filterStageGroups(
    lessonId: string,
    taskId: number,
    conditions: (
      stageGroup: TaskStageGroupInterface<IStageGroupMetadataMapInterface>
    ) => boolean
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    return await this.updateTask(lessonId, taskId, {
      stageGroups: task.stageGroups.filter(conditions),
    });
  }

  private async __filterStages(
    lessonId: string,
    taskId: number,
    conditions: (
      stage: TaskStageInterface<
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    ) => boolean
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    return await this.updateTask(lessonId, taskId, {
      stages: task.stages.filter(conditions),
    });
  }

  private async __updateStage(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    payload: Partial<
      TaskStageInterface<
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    >
  ) {
    const task = await this.getTaskById(lessonId, taskId);
    if (!task) return;

    await this.updateTask(lessonId, taskId, {
      stages: task.stages.map((stage) => {
        if (stage.name === stageName) {
          return {
            ...stage,
            ...payload,
          };
        }

        return stage;
      }),
    });
  }

  private async __updateStageProcedure(
    lessonId: string,
    taskId: number,
    stageName: keyof IStageMetadataMapInterface,
    procedureId: number,
    payload: Partial<TaskProcedureInterface>
  ) {
    const stage = await this.getStageByName(lessonId, taskId, stageName);
    if (!stage) return;

    return await this.__updateStage(lessonId, taskId, stageName, {
      procedures: stage.procedures.map((procedure) => {
        if (procedure.id === procedureId) {
          return {
            ...procedure,
            ...payload,
          };
        }

        return procedure;
      }),
    });
  }

  //
  // CONDITION UTILS
  //
  private __stageGroupConditionsStrict(
    targetLanguageItemId: number,
    stageGroupName: keyof IStageGroupMetadataMapInterface
  ) {
    return (
      stageGroup: TaskStageGroupInterface<IStageGroupMetadataMapInterface>
    ) =>
      stageGroup.targetLanguageItemId === targetLanguageItemId &&
      stageGroup.name === stageGroupName;
  }

  private __stageConditionsStrict(
    targetLanguageItemId: number,
    stageName: keyof IStageMetadataMapInterface
  ) {
    return (
      stage: TaskStageInterface<
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    ) =>
      stage.targetLanguageItemId === targetLanguageItemId &&
      stage.name === stageName;
  }

  private __stageConditions(stageName: keyof IStageMetadataMapInterface) {
    return (
      stage: TaskStageInterface<
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    ) => stage.name === stageName;
  }
}
