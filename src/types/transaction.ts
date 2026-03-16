export type TransactionCategory =
  | 'business-finance'
  | 'flights'
  | 'file-storage'
  | 'megaphone';

export interface Transaction {
  id: string;
  cardId: string;
  merchantName: string;
  date: string;
  amount: number;
  currency: string;
  category: TransactionCategory;
  description: string;
}
