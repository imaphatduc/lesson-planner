export interface DatabaseTableInterface<T> {
  subscribe: (listener: () => void) => () => boolean;
  add: (payload: T) => void;
  addMany: (data: T[]) => void;
  getAll: () => Promise<T[]>;
  get: (id: string) => Promise<T | undefined>;
  update: (id: string, payload: Partial<T>) => void;
  delete: (id: string) => void;
}
