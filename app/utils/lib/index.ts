import type { ILesson } from "./ILesson.type";
import type { ITargetLanguageItem } from "./ITargetLanguageItem.type";
import type { ITask } from "./ITask.type";
import type { IProcedure } from "./IProcedure.type";
import type {
  IStageGroupMetadata,
  IStageGroupName,
} from "./IStageGroupMetadata.type";
import type { IStageMetadata, IStageName } from "./IStageMetadata.type";
import type { ILessonMetadataMap } from "./ILessonMetadataMap.type";
import type { ILessonRepository } from "./ILessonRepository.type";
import type { ILessonService } from "./ILessonService.type";
import type { ITargetLanguageItemService } from "./ITargetLanguageItemService.type";
import type { ITaskService } from "./ITaskService.type";
import type { IProcedureService } from "./IProcedureService.type";
import type { IStageGroupMetadataService } from "./IStageGroupMetadataService.type";
import type { IStageMetadataService } from "./IStageMetadataService.type";

export type {
  ILesson,
  ITargetLanguageItem,
  ITask,
  IProcedure,
  IStageGroupMetadata,
  IStageGroupName,
  IStageMetadata,
  IStageName,
  ILessonMetadataMap,
  ILessonRepository,
  ILessonService,
  ITargetLanguageItemService,
  ITaskService,
  IProcedureService,
  IStageGroupMetadataService,
  IStageMetadataService,
};

import { lessonMetadataMap, lessonCodes } from "./lessonMetadataMap";
import {
  stageGroupMetadataMap,
  stageGroupNames,
} from "./stageGroupMetadataMap";
import { stageMetadataMap, stageNames } from "./stageMetadataMap";

export {
  lessonMetadataMap,
  lessonCodes,
  stageGroupMetadataMap,
  stageGroupNames,
  stageMetadataMap,
  stageNames,
};
