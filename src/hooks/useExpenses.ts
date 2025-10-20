import { useState, useEffect } from 'react';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  paymentMethod: string;
  supplier?: string;
  receipt?: string;
  notes?: string;
  status: 'paid' | 'pending' | 'overdue';
}

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = () => {
    try {
      const savedExpenses = localStorage.getItem('hotel_expenses');
      if (savedExpenses) {
        setExpenses(JSON.parse(savedExpenses));
      } else {
        // Default expenses
        const defaultExpenses: Expense[] = [
          {
            id: '1',
            description: 'Monthly Rent',
            amount: 15000,
            category: 'Rent',
            date: new Date().toISOString(),
            paymentMethod: 'Bank Transfer',
            status: 'paid',
            notes: 'Monthly rent payment'
          },
          {
            id: '2',
            description: 'Food Supplies',
            amount: 8500,
            category: 'Inventory',
            date: new Date(Date.now() - 86400000).toISOString(),
            paymentMethod: 'Cash',
            supplier: 'Fresh Market Ltd',
            status: 'paid'
          },
          {
            id: '3',
            description: 'Electricity Bill',
            amount: 2300,
            category: 'Utilities',
            date: new Date(Date.now() - 172800000).toISOString(),
            paymentMethod: 'Online',
            status: 'pending'
          }
        ];
        setExpenses(defaultExpenses);
        localStorage.setItem('hotel_expenses', JSON.stringify(defaultExpenses));
      }
    } catch (error) {
      console.error('Error loading expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const addExpense = (expense: Expense) => {
    const newExpenses = [expense, ...expenses];
    setExpenses(newExpenses);
    localStorage.setItem('hotel_expenses', JSON.stringify(newExpenses));
    window.dispatchEvent(new CustomEvent('expensesUpdated', { detail: newExpenses }));
  };

  const updateExpense = (id: string, updatedExpense: Expense) => {
    const newExpenses = expenses.map(expense => 
      expense.id === id ? updatedExpense : expense
    );
    setExpenses(newExpenses);
    localStorage.setItem('hotel_expenses', JSON.stringify(newExpenses));
    window.dispatchEvent(new CustomEvent('expensesUpdated', { detail: newExpenses }));
  };

  const deleteExpense = (id: string) => {
    const newExpenses = expenses.filter(expense => expense.id !== id);
    setExpenses(newExpenses);
    localStorage.setItem('hotel_expenses', JSON.stringify(newExpenses));
    window.dispatchEvent(new CustomEvent('expensesUpdated', { detail: newExpenses }));
  };

  const getExpensesByCategory = (category: string) => {
    return expenses.filter(expense => expense.category === category);
  };

  const getExpensesByStatus = (status: Expense['status']) => {
    return expenses.filter(expense => expense.status === status);
  };

  const getTotalByPeriod = (period: 'today' | 'week' | 'month' = 'month') => {
    let startDate = new Date();
    
    switch (period) {
      case 'today':
        startDate.setHours(0, 0, 0, 0);
        break;
      case 'week':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
    }

    return expenses
      .filter(expense => new Date(expense.date) >= startDate)
      .reduce((total, expense) => total + expense.amount, 0);
  };

  const getCategories = () => {
    return [...new Set(expenses.map(expense => expense.category))];
  };

  const searchExpenses = (query: string) => {
    return expenses.filter(expense => 
      expense.description.toLowerCase().includes(query.toLowerCase()) ||
      expense.category.toLowerCase().includes(query.toLowerCase()) ||
      (expense.supplier && expense.supplier.toLowerCase().includes(query.toLowerCase()))
    );
  };

  const getMonthlyTrend = () => {
    const monthlyData: { [key: string]: number } = {};
    
    expenses.forEach(expense => {
      const month = new Date(expense.date).toISOString().slice(0, 7);
      monthlyData[month] = (monthlyData[month] || 0) + expense.amount;
    });

    return Object.entries(monthlyData).map(([month, total]) => ({
      month,
      total
    })).sort((a, b) => a.month.localeCompare(b.month));
  };

  return {
    expenses,
    loading,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpensesByCategory,
    getExpensesByStatus,
    getTotalByPeriod,
    getCategories,
    searchExpenses,
    getMonthlyTrend,
    refreshExpenses: loadExpenses
  };
};