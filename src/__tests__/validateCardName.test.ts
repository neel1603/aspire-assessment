import { validateCardName } from '@/components/cards/AddCardModal';

describe('validateCardName', () => {
  it('rejects empty string', () => {
    expect(validateCardName('')).toBe('Cardholder name is required');
  });

  it('rejects whitespace only', () => {
    expect(validateCardName('   ')).toBe('Cardholder name is required');
  });

  it('rejects single character', () => {
    expect(validateCardName('A')).toMatch(/at least/);
  });

  it('rejects names with numbers', () => {
    expect(validateCardName('John123')).toMatch(/only contain letters/);
  });

  it('rejects names with special characters', () => {
    expect(validateCardName('John@Doe')).toMatch(/only contain letters/);
  });

  it('accepts valid name', () => {
    expect(validateCardName('Mark Henry')).toBeNull();
  });

  it('accepts hyphenated name', () => {
    expect(validateCardName("Mary-Jane O'Brien")).toBeNull();
  });

  it('rejects name exceeding max length', () => {
    const longName = 'A'.repeat(51);
    expect(validateCardName(longName)).toMatch(/at most/);
  });
});
