export interface TokenStore {
  set(token: string | null): void;
  get(): string | null;
  clear(): void;
}