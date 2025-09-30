export type OrderStatus = 'pending' | 'in-progress' | 'completed';

export interface Order {
  id: string;
  clientName: string;
  clientPhone?: string;
  description: string;
  material: string;
  price: number;
  deposit: number;
  remainingAmount: number;
  status: OrderStatus;
  createdAt: string;
  deliveryDate?: string;
  paidAt?: string;
  notes?: string;
}