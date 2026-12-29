export class TargetLanguageItem {
  id: number;
  name: string;
  current: boolean;

  constructor(d: { id: number; name: string; current?: boolean }) {
    this.id = d.id;
    this.name = d.name;
    this.current = d.current ?? false;
  }
}
