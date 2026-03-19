import { generateCardNumber, generateExpiry, generateCVV } from '@/services/cardGenerator';

describe('cardGenerator', () => {
  it('generates a 16-digit card number', () => {
    const num = generateCardNumber();
    expect(num).toMatch(/^\d{16}$/);
  });

  it('generates expiry in MM/YY format', () => {
    const expiry = generateExpiry();
    expect(expiry).toMatch(/^(0[1-9]|1[0-2])\/\d{2}$/);
  });

  it('generates expiry 3 years in the future', () => {
    const expiry = generateExpiry();
    const year = parseInt(expiry.split('/')[1], 10) + 2000;
    const expectedYear = new Date().getFullYear() + 3;
    expect(year).toBe(expectedYear);
  });

  it('generates a 3-digit CVV', () => {
    const cvv = generateCVV();
    expect(cvv).toMatch(/^\d{3}$/);
  });
});
