import type { BookInterface } from "./BookInterface.type";

export interface BookSeriesMapInterface {
  [bookCode: string]: BookInterface[];
}
