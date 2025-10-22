import { FontAwesome } from '@expo/vector-icons';
import { format, parseISO } from 'date-fns';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors } from '@/constants/Colors';
import { Expense } from '@/lib/types';

interface ExpenseCardProps {
  expense: Expense;
  onPress: (expense: Expense) => void;
  onToggleStatus: (expense: Expense) => void;
}

export default function ExpenseCard({ expense, onPress, onToggleStatus }: ExpenseCardProps) {
  const formatDate = (dateString: string) => {
    try {
      return format(parseISO(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <TouchableOpacity
      style={styles.expenseCard}
      onPress={() => onPress(expense)}
    >
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          <FontAwesome name="wrench" size={20} color={Colors.surface} />
        </View>
        
        <View style={styles.expenseInfo}>
          <Text style={styles.description} numberOfLines={1}>
            {expense.description}
          </Text>
          <Text style={styles.category}>{expense.category} • {formatDate(expense.date)}</Text>
          <Text style={styles.amount}>₦{expense.amount.toLocaleString()}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.statusBadge,
            expense.status === 'paid' ? styles.paidBadge : styles.pendingBadge
          ]}
          onPress={() => onToggleStatus(expense)}
        >
          <Text style={[
            styles.statusText,
            expense.status === 'paid' ? styles.paidText : styles.pendingText
          ]}>
            {expense.status === 'paid' ? 'Paid' : 'Unpaid'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  expenseCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  expenseInfo: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  category: {
    fontSize: 13,
    color: Colors.textLight,
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginLeft: 8,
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
});
