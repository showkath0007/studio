
'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

export type Currency = 'INR' | 'USD' | 'EUR';

export const currencySymbols: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

interface FinanceContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  currencySymbol: string;
  balance: number;
  addToBalance: (amount: number) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [balance, setBalance] = useState(10000);
  const currencySymbol = currencySymbols[currency];

  const addToBalance = useCallback((amount: number) => {
    setBalance(prev => prev + amount);
  }, []);

  return (
    <FinanceContext.Provider value={{ currency, setCurrency, currencySymbol, balance, addToBalance }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
