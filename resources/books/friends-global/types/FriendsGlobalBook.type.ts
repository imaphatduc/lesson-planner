import type { IntroductionUnit_FG, Unit_FG } from "./Unit.type";

export type FriendsGlobalBook = {
  name: string;
  units: {
    I: IntroductionUnit_FG;
    [key: number]: Unit_FG;
  };
};
