export type RaffleStatus = 'draft' | 'active' | 'drawn' | 'cancelled';
export type PrizeType = 'coins' | 'freeSpin' | 'bonus';

export interface RafflePrize {
  id: string;
  name: string;
  type: PrizeType;
  amount: number;
  quantity: number;
  imageUrl: string;
}

export interface Raffle {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  drawDate: string;
  status: RaffleStatus;
  ticketPrice: number;
  maxTicketsPerUser: number;
  prizes: RafflePrize[];
  totalTicketLimit: number | null;
  createdAt: string;
  updatedAt: string;
}
