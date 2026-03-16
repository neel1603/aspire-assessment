export function generateCardNumber(): string {
  const groups = Array.from({ length: 4 }, () =>
    Math.floor(1000 + Math.random() * 9000).toString()
  );
  return groups.join('');
}

export function generateExpiry(): string {
  const now = new Date();
  const futureYear = now.getFullYear() + 3;
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = String(futureYear).slice(-2);
  return `${month}/${year}`;
}

export function generateCVV(): string {
  return Math.floor(100 + Math.random() * 900).toString();
}

export function generateCardId(): string {
  return crypto.randomUUID();
}
