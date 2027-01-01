import type { BookInterface } from "~/models";

export interface FriendsGlobalBook extends BookInterface {
  code: "FG";
  level: "10" | "11" | "12";
}
