import type { FG_IntroductionUnit, FG_Unit } from "./unit";

export type FriendsGlobalBook = {
  name: string;
  units: {
    I: FG_IntroductionUnit;
    [key: number]: FG_Unit;
  };
};
