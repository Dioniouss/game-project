export abstract class Repository<T extends { id: string }> {
  abstract find(): Promise<T[]>;
  abstract findById(id: string): Promise<T | null>;
  abstract upsert(item: T): Promise<T>;
}
