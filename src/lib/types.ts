export type Category =
  | 'Salary' | 'Side Hustle' | 'Investment' // Income
  | 'Rent/Mortgage' | 'Utilities' | 'Food' | 'Subscriptions'
  | 'Transport' | 'Entertainment' | 'Shopping' | 'Health' | 'Other';

export type TransactionType = 'income' | 'expense';

export type Frequency = 'monthly' | 'weekly';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  date: string; // ISO format (YYYY-MM-DD)
  note: string;
  isRecurring: boolean;
  frequency?: Frequency;
}
