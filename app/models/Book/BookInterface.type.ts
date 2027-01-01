import type { BookUnitInterface } from "./BookUnitInterface.type";

export interface BookInterface {
  code: string;
  level: string;
  units: BookUnitInterface[];
}
