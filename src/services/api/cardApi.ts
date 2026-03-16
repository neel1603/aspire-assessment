import type { Card, NewCardPayload } from '@/types/card';
import { storage } from '../storage';
import { simulateDelay, createSuccessResponse, createErrorResponse } from './baseApi';
import type { ApiResponse } from './baseApi';
import { generateCardNumber, generateExpiry, generateCVV, generateCardId } from '../cardGenerator';
import { SEED_CARDS } from '../mockData';
import { transactionApi } from './transactionApi';

const STORAGE_KEY = 'cards';

function readCards(): Card[] {
  return storage.getItem<Card[]>(STORAGE_KEY) ?? [];
}

function writeCards(cards: Card[]): void {
  storage.setItem(STORAGE_KEY, cards);
}

export const cardApi = {
  initialize(): void {
    if (storage.hasKey(STORAGE_KEY)) return;
    storage.setItem(STORAGE_KEY, SEED_CARDS);
  },

  async getAll(): Promise<ApiResponse<Card[]>> {
    const cards = readCards();
    return simulateDelay(createSuccessResponse(cards));
  },

  async getById(id: string): Promise<ApiResponse<Card | null>> {
    const cards = readCards();
    const card = cards.find((c) => c.id === id) ?? null;

    if (!card) 
      return simulateDelay(createErrorResponse('Card not found', null));
    
    return simulateDelay(createSuccessResponse(card));
  },

  async add(payload: NewCardPayload): Promise<ApiResponse<Card>> {
    const newCard: Card = {
      id: generateCardId(),
      cardholderName: payload.cardholderName,
      cardNumber: generateCardNumber(),
      expiry: generateExpiry(),
      cvv: generateCVV(),
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    const cards = readCards();
    cards.push(newCard);
    writeCards(cards);
    return simulateDelay(createSuccessResponse(newCard));
  },

  async freeze(id: string): Promise<ApiResponse<Card | null>> {
    const cards = readCards();
    const card = cards.find((c) => c.id === id);

    if (!card) 
      return simulateDelay(createErrorResponse('Card not found', null));

    card.status = 'frozen';
    writeCards(cards);
    return simulateDelay(createSuccessResponse(card));
  },

  async unfreeze(id: string): Promise<ApiResponse<Card | null>> {
    const cards = readCards();
    const card = cards.find((c) => c.id === id);

    if (!card) 
      return simulateDelay(createErrorResponse('Card not found', null));

    card.status = 'active';
    writeCards(cards);
    return simulateDelay(createSuccessResponse(card));
  },

  async cancel(id: string): Promise<ApiResponse<null>> {
    const cards = readCards().filter((c) => c.id !== id);
    writeCards(cards);
    transactionApi.removeByCardId(id);
    return simulateDelay(createSuccessResponse(null));
  },
};
