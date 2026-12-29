import type { LessonSchema } from "~/schemas";

import { DatabaseTable } from "./DatabaseTable";

import Dexie, { type EntityTable } from "dexie";

type Db = Dexie & {
  myLessons: EntityTable<LessonSchema, "id">;
};

class Database {
  private db: Db;

  MyLessons: DatabaseTable<LessonSchema>;

  constructor() {
    this.db = new Dexie("db") as Db;

    this.db.version(1).stores({
      myLessons:
        "id,name,code,objectives,book,grade,unit,unitName,page,image,targetLanguageItems,tasks,currentStep",
    });

    this.MyLessons = new DatabaseTable(this.db.myLessons);
  }
}

export const db = new Database();
