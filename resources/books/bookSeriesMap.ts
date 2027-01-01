import type { BookSeriesMapInterface } from "~/models";
import { FG_10 } from "./friends-global";
import { SPOUT_INT } from "./speakout";

export const bookSeriesMap: BookSeriesMapInterface = {
  FG: [FG_10],
  SPOUT: [SPOUT_INT],
} as const;
