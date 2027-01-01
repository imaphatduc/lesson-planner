import type { BookInterface } from "~/models";

export interface SpeakoutBook extends BookInterface {
  code: "SPOUT";
  level: "Intermediate";
}
