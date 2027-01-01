import type {
  StageMetadataMapInterface,
  StageGroupMetadataMapInterface,
  LessonMetadataMapInterface,
  BookMetadataMapInterface,
  ProcedureMetadataMapInterface,
} from "~/models";
import { Lesson } from "~/models";

export interface LessonRepositoryInterface<
  ILessonMetadataMapInterface extends LessonMetadataMapInterface,
  IBookMetadataMapInterface extends BookMetadataMapInterface<ILessonMetadataMapInterface>,
  IStageGroupMetadataMapInterface extends StageGroupMetadataMapInterface,
  IStageMetadataMapInterface extends StageMetadataMapInterface<IStageGroupMetadataMapInterface>,
  IProcedureMetadataMapInterface extends ProcedureMetadataMapInterface<
    IStageGroupMetadataMapInterface,
    IStageMetadataMapInterface
  >
> {
  subscribe: (listener: () => void) => () => boolean;

  addMany: (
    payload: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >[]
  ) => Promise<
    Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >[]
  >;

  add: (
    payload: Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  ) => Promise<
    Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >
  >;

  getAll: () => Promise<
    Lesson<
      ILessonMetadataMapInterface,
      IBookMetadataMapInterface,
      IStageGroupMetadataMapInterface,
      IStageMetadataMapInterface,
      IProcedureMetadataMapInterface
    >[]
  >;

  get: (
    id: string
  ) => Promise<
    | Lesson<
        ILessonMetadataMapInterface,
        IBookMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface,
        IProcedureMetadataMapInterface
      >
    | undefined
  >;

  update: (
    id: string,
    payload: Partial<
      Lesson<
        ILessonMetadataMapInterface,
        IBookMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface,
        IProcedureMetadataMapInterface
      >
    >
  ) => Promise<
    | Lesson<
        ILessonMetadataMapInterface,
        IBookMetadataMapInterface,
        IStageGroupMetadataMapInterface,
        IStageMetadataMapInterface,
        IProcedureMetadataMapInterface
      >
    | undefined
  >;
}
