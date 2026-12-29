import type {
  StageMetadataMap,
  StageGroupMetadataMap,
  LessonMetadataMap,
} from "~/models";
import { Lesson } from "~/models";

export interface LessonRepositoryInterface<
  ILessonMetadataMap extends LessonMetadataMap,
  IStageGroupMetadataMap extends StageGroupMetadataMap,
  IStageMetadataMap extends StageMetadataMap<IStageGroupMetadataMap>
> {
  subscribe: (listener: () => void) => () => boolean;

  addMany: (
    payload: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >[]
  ) => Promise<
    Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>[]
  >;

  add: (
    payload: Lesson<
      ILessonMetadataMap,
      IStageGroupMetadataMap,
      IStageMetadataMap
    >
  ) => Promise<
    Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>
  >;

  getAll: () => Promise<
    Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>[]
  >;

  get: (
    id: string
  ) => Promise<
    | Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>
    | undefined
  >;

  update: (
    id: string,
    payload: Partial<
      Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>
    >
  ) => Promise<
    | Lesson<ILessonMetadataMap, IStageGroupMetadataMap, IStageMetadataMap>
    | undefined
  >;
}
