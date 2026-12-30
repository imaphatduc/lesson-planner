import type {
  StageMetadataMapInterface,
  StageGroupMetadataMapInterface,
  LessonMetadataMapInterface,
} from "~/models";
import { Lesson } from "~/models";

export interface LessonRepositoryInterface<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>
> {
  subscribe: (listener: () => void) => () => boolean;

  addMany: (
    payload: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >[]
  ) => Promise<
    Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >[]
  >;

  add: (
    payload: Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >
  ) => Promise<
    Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >
  >;

  getAll: () => Promise<
    Lesson<
      ILessonMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface
    >[]
  >;

  get: (
    id: string
  ) => Promise<
    | Lesson<
        ILessonMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    | undefined
  >;

  update: (
    id: string,
    payload: Partial<
      Lesson<
        ILessonMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    >
  ) => Promise<
    | Lesson<
        ILessonMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface
      >
    | undefined
  >;
}
