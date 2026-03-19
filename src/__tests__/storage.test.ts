import { storage } from '@/services/storage';

beforeEach(() => {
  localStorage.clear();
});

describe('storage', () => {
  it('stores and retrieves a value', () => {
    storage.setItem('test', { name: 'Mark' });
    expect(storage.getItem('test')).toEqual({ name: 'Mark' });
  });

  it('returns null for missing key', () => {
    expect(storage.getItem('nonexistent')).toBeNull();
  });

  it('removes a value', () => {
    storage.setItem('test', 'value');
    storage.removeItem('test');
    expect(storage.getItem('test')).toBeNull();
  });

  it('checks key existence', () => {
    expect(storage.hasKey('test')).toBe(false);
    storage.setItem('test', true);
    expect(storage.hasKey('test')).toBe(true);
  });

  it('handles corrupted JSON gracefully', () => {
    localStorage.setItem('aspire_broken', '{invalid json');
    expect(storage.getItem('broken')).toBeNull();
  });
});
