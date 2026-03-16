const PREFIX = 'aspire_';

function prefixKey(key: string): string {
  return `${PREFIX}${key}`;
}

export const storage = {
  getItem<T>(key: string): T | null {
    const raw = localStorage.getItem(prefixKey(key));
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  setItem<T>(key: string, value: T): void {
    localStorage.setItem(prefixKey(key), JSON.stringify(value));
  },

  removeItem(key: string): void {
    localStorage.removeItem(prefixKey(key));
  },

  hasKey(key: string): boolean {
    return localStorage.getItem(prefixKey(key)) !== null;
  },
};
