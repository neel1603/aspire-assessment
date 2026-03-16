import { createContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Card } from '@/types/card';
import type { Transaction } from '@/types/transaction';
import { cardApi, transactionApi } from '@/services/api';

interface CardContextValue {
  cards: Card[];
  selectedCardId: string | null;
  selectedCard: Card | null;
  transactions: Transaction[];
  isLoading: boolean;
  showCardNumber: boolean;
  setShowCardNumber: (show: boolean) => void;
  selectCard: (id: string) => void;
  addCard: (name: string) => Promise<void>;
  freezeCard: (id: string) => Promise<void>;
  unfreezeCard: (id: string) => Promise<void>;
  cancelCard: (id: string) => Promise<void>;
}

export const CardContext = createContext<CardContextValue | null>(null);

interface CardProviderProps {
  children: ReactNode;
}

export function CardProvider({ children }: CardProviderProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCardNumber, setShowCardNumber] = useState(false);

  const selectedCard = cards.find((c) => c.id === selectedCardId) ?? null;

  const fetchCards = useCallback(async () => {
    const response = await cardApi.getAll();
    if (response.success) {
      setCards(response.data);
      if (!selectedCardId && response.data.length > 0) {
        setSelectedCardId(response.data[0].id);
      }
    }
  }, [selectedCardId]);

  const fetchTransactions = useCallback(async (cardId: string) => {
    const response = await transactionApi.getByCardId(cardId);
    if (response.success) {
      setTransactions(response.data);
    }
  }, []);

  useEffect(() => {
    cardApi.initialize();
    transactionApi.initialize();
    fetchCards().then(() => setIsLoading(false));
  }, [fetchCards]);

  useEffect(() => {
    if (selectedCardId) {
      fetchTransactions(selectedCardId);
    }
  }, [selectedCardId, fetchTransactions]);

  const selectCard = useCallback((id: string) => {
    setSelectedCardId(id);
    setShowCardNumber(false);
  }, []);

  const addCard = useCallback(async (name: string) => {
    const response = await cardApi.add({ cardholderName: name });
    if (response.success) {
      await fetchCards();
      setSelectedCardId(response.data.id);
    }
  }, [fetchCards]);

  const freezeCard = useCallback(async (id: string) => {
    const response = await cardApi.freeze(id);
    if (response.success) {
      await fetchCards();
    }
  }, [fetchCards]);

  const unfreezeCard = useCallback(async (id: string) => {
    const response = await cardApi.unfreeze(id);
    if (response.success) {
      await fetchCards();
    }
  }, [fetchCards]);

  const cancelCard = useCallback(async (id: string) => {
    await cardApi.cancel(id);
    const remaining = cards.filter((c) => c.id !== id);
    setCards(remaining);
    if (selectedCardId === id) {
      setSelectedCardId(remaining.length > 0 ? remaining[0].id : null);
    }
  }, [cards, selectedCardId]);

  const value: CardContextValue = {
    cards,
    selectedCardId,
    selectedCard,
    transactions,
    isLoading,
    showCardNumber,
    setShowCardNumber,
    selectCard,
    addCard,
    freezeCard,
    unfreezeCard,
    cancelCard,
  };

  return (
    <CardContext.Provider value={value}>
      {children}
    </CardContext.Provider>
  );
}
