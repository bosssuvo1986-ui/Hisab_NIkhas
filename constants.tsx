
import React from 'react';
import { 
  Wallet, 
  History, 
  ShoppingBag,
  LayoutDashboard,
  MinusCircle,
  CreditCard,
  HandCoins,
  Store
} from 'lucide-react';

export const CATEGORIES = {
  income: ['বেতন', 'ফ্রিল্যান্স', 'ব্যবসা', 'উপহার', 'অন্যান্য'],
  expense: ['মুদি', 'ভাড়া', 'বিল', 'পরিবহন', 'বিনোদোন', 'শিক্ষা', 'স্বাস্থ্য', 'অন্যান্য']
};

export const BILL_CATEGORIES = [
  'বাসা ভাড়া',
  'বিদ্যুৎ বিল',
  'জল বিল',
  'গ্যাস বিল',
  'ইন্টারনেট বিল',
  'অন্যান্য'
];

export const INSTALLMENT_CATEGORIES = [
  'ব্যাংক ঋণ',
  'সমিতি',
  'এনজিও কিস্তি',
  'অন্যান্য'
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: <LayoutDashboard size={22} /> },
  { id: 'income', label: 'আয়', icon: <Wallet size={22} /> },
  { id: 'expense', label: 'ব্যয়', icon: <MinusCircle size={22} /> },
  { id: 'bills', label: 'বিল/কিস্তি', icon: <CreditCard size={22} /> },
  { id: 'loans', label: 'হাওলাদ', icon: <HandCoins size={22} /> },
  { id: 'shop', label: 'দোকান', icon: <Store size={22} /> },
  { id: 'transactions', label: 'লেনদেন', icon: <History size={22} /> },
  { id: 'market', label: 'বাজার', icon: <ShoppingBag size={22} /> }
];

export const CURRENCY_SYMBOLS: Record<string, string> = {
  BDT: '৳',
  USD: '$',
  EUR: '€'
};
