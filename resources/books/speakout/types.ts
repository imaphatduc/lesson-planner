import type { SPOUT_Unit } from "./unit";

export type SpeakoutBook = {
  name: string;
  units: {
    [key: number]: SPOUT_Unit;
  };
};
