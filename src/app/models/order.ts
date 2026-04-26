import { CartItem } from './cart';

export type Order = {
  id: number;
  userId: number;
  total: number;
  items: CartItem[];
  paymentStatus: 'success' | 'failed';
};
