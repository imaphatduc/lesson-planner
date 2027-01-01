import type { ILesson } from "~/utils/lib";

export type PendingLesson = Omit<
  ILesson,
  "code" | "bookCode" | "bookLevel" | "unitCode" | "groupCode"
> & {
  code: ILesson["code"] | null;
  bookCode: ILesson["bookCode"] | null;
  bookLevel: ILesson["bookLevel"] | null;
  unitCode: ILesson["unitCode"] | null;
  groupCode: NonNullable<ILesson["groupCode"]> | null;
};
