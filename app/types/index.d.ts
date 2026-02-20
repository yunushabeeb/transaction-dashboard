export interface TransactionType {
  id: number;
  amount: number;
  type: 'credit' | 'debit';
  status: success;
  date: string;
}
