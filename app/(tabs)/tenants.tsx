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

import { Colors } from '@/constants/Colors';
import { storage } from '@/lib/storage';
import { Tenant } from '@/lib/types';

export default function TenantsScreen() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTenants = async () => {
    try {
      const data = await storage.getTenants();
      setTenants(data);
    } catch (error) {
      console.error('Error loading tenants:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load tenants when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadTenants();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadTenants();
  };

  const handleAddTenant = () => {
    router.push('/tenant/add');
  };

  const handleTenantPress = (tenant: Tenant) => {
    router.push(`/tenant/${tenant.id}`);
  };

  const renderTenantCard = ({ item }: { item: Tenant }) => (
    <TouchableOpacity
      style={styles.tenantCard}
      onPress={() => handleTenantPress(item)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.tenantName}>{item.name}</Text>
        <View style={[
          styles.statusBadge,
          item.status === 'paid' ? styles.paidBadge : styles.pendingBadge
        ]}>
          <Text style={[
            styles.statusText,
            item.status === 'paid' ? styles.paidText : styles.pendingText
          ]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>
      
      {item.property ? (
        <Text style={styles.property}>{item.property}</Text>
      ) : null}
      
      <View style={styles.cardFooter}>
        <Text style={styles.rent}>₦{item.annualRent.toLocaleString()}/year</Text>
        {item.phone ? (
          <Text style={styles.phone}>{item.phone}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <FontAwesome name="users" size={64} color={Colors.textLight} />
      <Text style={styles.emptyTitle}>No Tenants Yet</Text>
      <Text style={styles.emptySubtitle}>
        Add your first tenant to get started
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={handleAddTenant}>
        <Text style={styles.emptyButtonText}>Add Tenant</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading tenants...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tenants}
        renderItem={renderTenantCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={tenants.length === 0 ? styles.emptyContainer : styles.listContainer}
        ListEmptyComponent={renderEmptyState}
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
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
  },
  tenantCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tenantName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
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
  property: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rent: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  phone: {
    fontSize: 14,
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
