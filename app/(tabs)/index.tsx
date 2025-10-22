import { useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import MetricCard from '@/components/dashboard/MetricCard';
import { Colors } from '@/constants/Colors';
import { calculateDashboardMetrics, DashboardMetrics, formatCurrency } from '@/lib/dashboardUtils';
import { storage } from '@/lib/storage';

export default function DashboardScreen() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalTenants: 0,
    pendingPayments: 0,
    expectedRevenue: 0,
    collectedRevenue: 0,
    totalExpenses: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboardData = async () => {
    try {
      const [tenants, expenses] = await Promise.all([
        storage.getTenants(),
        storage.getExpenses(),
      ]);
      
      const calculatedMetrics = calculateDashboardMetrics(tenants, expenses);
      setMetrics(calculatedMetrics);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadDashboardData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* First Row - Tenant Metrics */}
        <View style={styles.row}>
          <MetricCard
            title="Total Tenants"
            value={metrics.totalTenants.toString()}
            icon="users"
            color={Colors.primary}
          />
          <View style={styles.gap} />
          <MetricCard
            title="Pending Payments"
            value={metrics.pendingPayments.toString()}
            icon="clock-o"
            color={Colors.error}
          />
        </View>

        {/* Second Row - Revenue Metrics */}
        <View style={styles.row}>
          <MetricCard
            title="Expected Revenue"
            value={formatCurrency(metrics.expectedRevenue)}
            icon="money"
            color={Colors.primary}
          />
          <View style={styles.gap} />
          <MetricCard
            title="Collected Revenue"
            value={formatCurrency(metrics.collectedRevenue)}
            icon="check-circle"
            color={Colors.success}
          />
        </View>

        {/* Third Row - Expense Metrics */}
        <View style={styles.row}>
          <MetricCard
            title="Total Expenses"
            value={formatCurrency(metrics.totalExpenses)}
            icon="credit-card"
            color={Colors.secondary}
          />
          <View style={styles.gap} />
          <View style={styles.placeholder} />
        </View>

        {/* Summary Section */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Quick Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Net Revenue:</Text>
            <Text style={[
              styles.summaryValue,
              { color: (metrics.collectedRevenue - metrics.totalExpenses) >= 0 ? Colors.success : Colors.error }
            ]}>
              {formatCurrency(metrics.collectedRevenue - metrics.totalExpenses)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Collection Rate:</Text>
            <Text style={styles.summaryValue}>
              {metrics.totalTenants > 0 
                ? `${Math.round(((metrics.totalTenants - metrics.pendingPayments) / metrics.totalTenants) * 100)}%`
                : '0%'
              }
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  gap: {
    width: 12,
  },
  placeholder: {
    flex: 1,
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
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 8,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textLight,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
});
