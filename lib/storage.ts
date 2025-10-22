import AsyncStorage from '@react-native-async-storage/async-storage';
import { Contact, Expense, Tenant } from './types';

const KEYS = {
  TENANTS: '@tenants',
  EXPENSES: '@expenses',
  CONTACTS: '@contacts',
};

export const storage = {
  // Get all tenants
  getTenants: async (): Promise<Tenant[]> => {
    try {
      const data = await AsyncStorage.getItem(KEYS.TENANTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting tenants:', error);
      return [];
    }
  },
  
  // Save all tenants
  saveTenants: async (tenants: Tenant[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEYS.TENANTS, JSON.stringify(tenants));
    } catch (error) {
      console.error('Error saving tenants:', error);
    }
  },
  
  // Get all expenses
  getExpenses: async (): Promise<Expense[]> => {
    try {
      const data = await AsyncStorage.getItem(KEYS.EXPENSES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting expenses:', error);
      return [];
    }
  },
  
  // Save all expenses
  saveExpenses: async (expenses: Expense[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses:', error);
    }
  },
  
  // Get all contacts
  getContacts: async (): Promise<Contact[]> => {
    try {
      const data = await AsyncStorage.getItem(KEYS.CONTACTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting contacts:', error);
      return [];
    }
  },
  
  // Save all contacts
  saveContacts: async (contacts: Contact[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(KEYS.CONTACTS, JSON.stringify(contacts));
    } catch (error) {
      console.error('Error saving contacts:', error);
    }
  },
};
