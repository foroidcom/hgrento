import { router } from 'expo-router';
import React from 'react';
import Toast from 'react-native-toast-message';

import ExpenseForm from '@/components/expense/ExpenseForm';
import { storage } from '@/lib/storage';
import { Expense } from '@/lib/types';

export default function AddExpenseScreen() {
  const handleSave = async (expenseData: Omit<Expense, 'id'>) => {
    try {
      const expense: Expense = {
        ...expenseData,
        id: Date.now().toString(),
      };

      const expenses = await storage.getExpenses();
      expenses.push(expense);
      await storage.saveExpenses(expenses);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Expense added successfully',
      });

      router.back();
    } catch (error) {
      throw error; // Let ExpenseForm handle the error display
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ExpenseForm
      onSave={handleSave}
      onCancel={handleCancel}
      title="Add New Expense"
      saveButtonText="Save Expense"
    />
  );
}
