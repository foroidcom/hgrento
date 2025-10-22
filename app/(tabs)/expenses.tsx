import { FontAwesome } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import ExpenseCard from '@/components/expense/ExpenseCard';
import { Colors } from '@/constants/Colors';
import { storage } from '@/lib/storage';
import { Expense } from '@/lib/types';

export default function ExpensesScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Calculate analytics
  const analytics = React.useMemo(() => {
    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const paidAmount = expenses.filter(e => e.status === 'paid').reduce((sum, expense) => sum + expense.amount, 0);
    const pendingAmount = expenses.filter(e => e.status === 'pending').reduce((sum, expense) => sum + expense.amount, 0);
    const paidCount = expenses.filter(e => e.status === 'paid').length;
    const pendingCount = expenses.filter(e => e.status === 'pending').length;

    return {
      totalAmount,
      paidAmount,
      pendingAmount,
      totalCount: expenses.length,
      paidCount,
      pendingCount,
    };
  }, [expenses]);

  const loadExpenses = async () => {
    try {
      const data = await storage.getExpenses();
      // Sort by date (newest first)
      const sortedData = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setExpenses(sortedData);
    } catch (error) {
      console.error('Error loading expenses:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load expenses when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadExpenses();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadExpenses();
  };

  const handleAddExpense = () => {
    router.push('/expense/add');
  };

  const handleExpensePress = (expense: Expense) => {
    router.push(`/expense/${expense.id}`);
  };

  const handleToggleStatus = async (expense: Expense) => {
    try {
      const newStatus: 'paid' | 'pending' = expense.status === 'paid' ? 'pending' : 'paid';
      const updatedExpenses = expenses.map(e => 
        e.id === expense.id ? { ...e, status: newStatus } : e
      );
      
      await storage.saveExpenses(updatedExpenses);
      setExpenses(updatedExpenses);
      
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

  const renderExpenseCard = ({ item }: { item: Expense }) => (
    <ExpenseCard
      expense={item}
      onPress={handleExpensePress}
      onToggleStatus={handleToggleStatus}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <FontAwesome name="money" size={64} color={Colors.textLight} />
      <Text style={styles.emptyTitle}>No Expenses Yet</Text>
      <Text style={styles.emptySubtitle}>
        Add your first expense to start tracking
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={handleAddExpense}>
        <Text style={styles.emptyButtonText}>Add Expense</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading expenses...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={expenses}
        renderItem={renderExpenseCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={expenses.length === 0 ? styles.emptyContainer : styles.listContainer}
        ListEmptyComponent={renderEmptyState}
        ListHeaderComponent={expenses.length > 0 ? (
          <View style={styles.analyticsContainer}>
            {/* Total Expenses Card */}
            <View style={styles.totalCard}>
              <View style={styles.totalHeader}>
                <View style={styles.iconContainer}>
                  <FontAwesome name="credit-card" size={24} color={Colors.surface} />
                </View>
                <View style={styles.totalInfo}>
                  <Text style={styles.totalLabel}>Total Expenses</Text>
                  <Text style={styles.totalAmount}>₦{analytics.totalAmount.toLocaleString()}</Text>
                  <Text style={styles.totalCount}>{analytics.totalCount} expenses</Text>
                </View>
              </View>
            </View>

            {/* Paid vs Pending */}
            <View style={styles.statusRow}>
              <View style={styles.statusCard}>
                <View style={styles.statusHeader}>
                  <FontAwesome name="check-circle" size={16} color={Colors.success} />
                  <Text style={styles.statusLabel}>Paid</Text>
                </View>
                <Text style={styles.statusAmount}>₦{analytics.paidAmount.toLocaleString()}</Text>
                <Text style={styles.statusCount}>{analytics.paidCount} item{analytics.paidCount !== 1 ? 's' : ''}</Text>
              </View>

              <View style={styles.statusCard}>
                <View style={styles.statusHeader}>
                  <FontAwesome name="clock-o" size={16} color={Colors.error} />
                  <Text style={styles.statusLabel}>Unpaid</Text>
                </View>
                <Text style={styles.statusAmount}>₦{analytics.pendingAmount.toLocaleString()}</Text>
                <Text style={styles.statusCount}>{analytics.pendingCount} item{analytics.pendingCount !== 1 ? 's' : ''}</Text>
              </View>
            </View>
          </View>
        ) : null}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8,
  },
  addButtonText: {
    color: Colors.surface,
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  emptyContainer: {
    flex: 1,
  },
  analyticsContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  totalCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  totalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  totalInfo: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 16,
    color: Colors.textLight,
    marginBottom: 4,
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 2,
  },
  totalCount: {
    fontSize: 14,
    color: Colors.textLight,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statusCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: Colors.textLight,
    marginLeft: 6,
  },
  statusAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 2,
  },
  statusCount: {
    fontSize: 12,
    color: Colors.textLight,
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: Colors.surface,
    fontWeight: '600',
    fontSize: 16,
  },
});
