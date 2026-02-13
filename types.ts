
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  note: string;
  isRecurring: boolean;
  unitPrice?: number;
  quantity?: number;
  unit?: string;
}

export interface Bill {
  id: string;
  name: string;
  category: string;
  amount: number;
  dueDate: string;
  isPaid: boolean;
  whatsapp?: string;
  totalInstallments?: number;
  paidInstallments?: number;
  frequency: 'once' | 'weekly' | 'monthly';
}

export interface Repayment {
  id: string;
  amount: number;
  date: string;
}

export interface Loan {
  id: string;
  personName: string;
  whatsapp: string;
  amount: number;
  remainingAmount: number;
  date: string;
  type: 'lent' | 'borrowed';
  status: 'pending' | 'cleared';
  repayments: Repayment[];
}

export interface ShopRepayment {
  id: string;
  amount: number;
  date: string;
}

export interface ShopCredit {
  id: string;
  shopName: string;
  whatsapp: string;
  amount: number;
  remainingAmount: number;
  date: string;
  items?: string;
  repayments: ShopRepayment[];
  status: 'pending' | 'cleared';
}

export interface MarketItem {
  id: string;
  name: string;
  currentPrice: number;
  previousPrice: number;
  category: string;
  unit: string;
}

export interface Budget {
  category: string;
  limit: number;
}

export type Currency = 'BDT' | 'USD' | 'EUR';

export interface FinanceState {
  transactions: Transaction[];
  bills: Bill[];
  loans: Loan[];
  shopCredits: ShopCredit[];
  marketItems: MarketItem[];
  budgets: Budget[];
  currency: Currency;
  isDarkMode: boolean;
}
