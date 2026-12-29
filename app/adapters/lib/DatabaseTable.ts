import type { DatabaseTableInterface } from "~/ports/lib";

import type { InsertType, Table } from "dexie";

export class DatabaseTable<Schema extends { id: string }>
  implements DatabaseTableInterface<Schema>
{
  private data: Table<Schema, string, InsertType<Schema, "id">>;

  private listeners = new Set<() => void>();

  constructor(data: Table<Schema, string, InsertType<Schema, "id">>) {
    this.data = data;
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  async add(payload: Schema) {
    await this.data.add(payload);
    this.__notify();
  }

  async addMany(data: Schema[]) {
    await this.data.bulkPut(data);
    this.__notify();
  }

  async getAll() {
    return await this.data.toArray();
  }

  async get(id: string) {
    return await this.data.get({ id });
  }

  async update(id: string, payload: Partial<Schema>) {
    await this.data
      .filter((d) => d.id === id)
      .modify((d) => {
        Object.assign(d, payload);
      });

    this.__notify();
  }

  async delete(id: string) {
    await this.data.delete(id);
    this.__notify();
  }

  private __notify() {
    this.listeners.forEach((listener) => listener());
  }
}
