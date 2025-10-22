import { FontAwesome } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import { Colors } from '@/constants/Colors';
import { storage } from '@/lib/storage';
import { Expense } from '@/lib/types';

export default function ExpenseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpense();
  }, [id]);

  const loadExpense = async () => {
    try {
      const expenses = await storage.getExpenses();
      const foundExpense = expenses.find(e => e.id === id);
      
      if (foundExpense) {
        setExpense(foundExpense);
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Expense not found',
        });
        router.back();
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load expense',
      });
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!expense) return;

    try {
      const expenses = await storage.getExpenses();
      const newStatus: 'paid' | 'pending' = expense.status === 'paid' ? 'pending' : 'paid';
      const updatedExpenses = expenses.map(e => 
        e.id === expense.id ? { ...e, status: newStatus } : e
      );
      
      await storage.saveExpenses(updatedExpenses);
      setExpense(prev => prev ? { ...prev, status: newStatus } : null);
      
      Toast.show({
        type: 'success',
        text1: 'Status Updated',
        text2: `Expense marked as ${newStatus}`,
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to update expense status',
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading expense...</Text>
      </View>
    );
  }

  if (!expense) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Expense not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.description}>{expense.description}</Text>
          <View style={[
            styles.statusBadge,
            expense.status === 'paid' ? styles.paidBadge : styles.pendingBadge
          ]}>
            <Text style={[
              styles.statusText,
              expense.status === 'paid' ? styles.paidText : styles.pendingText
            ]}>
              {expense.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Amount:</Text>
          <Text style={styles.amount}>₦{expense.amount.toLocaleString()}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{new Date(expense.date).toLocaleDateString()}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Category:</Text>
          <Text style={styles.value}>{expense.category}</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={[
            styles.statusButton,
            expense.status === 'paid' ? styles.markPendingButton : styles.markPaidButton
          ]}
          onPress={handleToggleStatus}
        >
          <FontAwesome 
            name={expense.status === 'paid' ? 'clock-o' : 'check-circle'} 
            size={16} 
            color={Colors.surface} 
          />
          <Text style={styles.statusButtonText}>
            Mark as {expense.status === 'paid' ? 'Pending' : 'Paid'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: 16,
    color: Colors.textLight,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  errorText: {
    fontSize: 16,
    color: Colors.error,
  },
  card: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  description: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  paidBadge: {
    backgroundColor: Colors.success + '20',
  },
  pendingBadge: {
    backgroundColor: Colors.error + '20',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  paidText: {
    color: Colors.success,
  },
  pendingText: {
    color: Colors.error,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textLight,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  value: {
    fontSize: 16,
    color: Colors.text,
  },
  actionsContainer: {
    padding: 16,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  markPaidButton: {
    backgroundColor: Colors.success,
  },
  markPendingButton: {
    backgroundColor: Colors.error,
  },
  statusButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
