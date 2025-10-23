'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Transaction } from '@/lib/data';

type TransactionInput = Omit<Transaction, 'id' | 'timestamp'>;

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transactionInput: TransactionInput) => void;
};

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (transactionInput: TransactionInput) => {
    if(typeof window === 'undefined') return;
    const newTransaction: Transaction = {
      ...transactionInput,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = (): TransactionContextType => {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};
