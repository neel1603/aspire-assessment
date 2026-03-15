export type CardStatus = 'active' | 'frozen';

export interface Card {
  id: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  status: CardStatus;
  createdAt: string;
}

export interface NewCardPayload {
  cardholderName: string;
}
