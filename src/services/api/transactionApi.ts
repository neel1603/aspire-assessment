import type { Transaction } from '@/types/transaction';
import { storage } from '../storage';
import { simulateDelay, createSuccessResponse } from './baseApi';
import type { ApiResponse } from './baseApi';
import { SEED_TRANSACTIONS } from '../mockData';

const STORAGE_KEY = 'transactions';

function readTransactions(): Transaction[] {
  return storage.getItem<Transaction[]>(STORAGE_KEY) ?? [];
}

export const transactionApi = {
  initialize(): void {
    if (storage.hasKey(STORAGE_KEY)) return;
    storage.setItem(STORAGE_KEY, SEED_TRANSACTIONS);
  },

  async getByCardId(cardId: string): Promise<ApiResponse<Transaction[]>> {
    const transactions = readTransactions().filter((t) => t.cardId === cardId);
    return simulateDelay(createSuccessResponse(transactions));
  },

  async getAll(): Promise<ApiResponse<Transaction[]>> {
    const transactions = readTransactions();
    return simulateDelay(createSuccessResponse(transactions));
  },

  removeByCardId(cardId: string): void {
    const transactions = readTransactions().filter((t) => t.cardId !== cardId);
    storage.setItem(STORAGE_KEY, transactions);
  },
};
