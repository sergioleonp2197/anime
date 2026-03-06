interface CacheEntry<TValue> {
  expiresAt: number;
  value: TValue;
}

export class MemoryCache {
  private readonly store = new Map<string, CacheEntry<unknown>>();

  constructor(private readonly defaultTtlMs: number) {}

  get<TValue>(key: string): TValue | null {
    const hit = this.store.get(key);

    if (!hit) {
      return null;
    }

    if (Date.now() > hit.expiresAt) {
      this.store.delete(key);
      return null;
    }

    return hit.value as TValue;
  }

  set<TValue>(key: string, value: TValue, ttlMs = this.defaultTtlMs): void {
    this.store.set(key, { value, expiresAt: Date.now() + ttlMs });
  }
}
