export type NotificationType =
  | 'OFFER'
  | 'RESTOCK'
  | 'GENERAL'
  | 'NEW_PRODUCT';

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}