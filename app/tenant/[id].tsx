import { FontAwesome } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Toast from 'react-native-toast-message';

import ReminderButton from '@/components/tenant/ReminderButton';
import StatusToggleButton from '@/components/tenant/StatusToggleButton';
import TenantDetailCard from '@/components/tenant/TenantDetailCard';
import { Colors } from '@/constants/Colors';
import { storage } from '@/lib/storage';
import { Tenant } from '@/lib/types';

export default function TenantDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    loadTenant();
  }, [id]);

  const loadTenant = async () => {
    try {
      const tenants = await storage.getTenants();
      const foundTenant = tenants.find(t => t.id === id);
      
      if (foundTenant) {
        setTenant(foundTenant);
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Tenant not found',
        });
        router.back();
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load tenant',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async () => {
    if (!tenant) return;

    setStatusLoading(true);
    try {
      const tenants = await storage.getTenants();
      const updatedTenants = tenants.map(t => 
        t.id === tenant.id 
          ? { ...t, status: t.status === 'paid' ? 'pending' : 'paid' as 'paid' | 'pending' }
          : t
      );
      
      await storage.saveTenants(updatedTenants);
      
      // Update local state
      setTenant(prev => prev ? {
        ...prev,
        status: prev.status === 'paid' ? 'pending' : 'paid'
      } : null);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: `Tenant marked as ${tenant.status === 'paid' ? 'pending' : 'paid'}`,
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to update status',
      });
    } finally {
      setStatusLoading(false);
    }
  };

  const handleEdit = () => {
    router.push(`/tenant/edit/${tenant?.id}`);
  };


  const handleDelete = () => {
    Alert.alert(
      'Delete Tenant',
      `Are you sure you want to delete ${tenant?.name}? This action cannot be undone.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: confirmDelete,
        },
      ]
    );
  };

  const confirmDelete = async () => {
    if (!tenant) return;

    try {
      const tenants = await storage.getTenants();
      const filteredTenants = tenants.filter(t => t.id !== tenant.id);
      await storage.saveTenants(filteredTenants);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Tenant deleted successfully',
      });

      router.back();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to delete tenant',
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading tenant...</Text>
      </View>
    );
  }

  if (!tenant) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Tenant not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TenantDetailCard tenant={tenant} />

      <View style={styles.actionsContainer}>
        <StatusToggleButton
          currentStatus={tenant.status}
          onToggle={handleStatusToggle}
          loading={statusLoading}
        />

        <ReminderButton tenantId={tenant.id} />

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
            <FontAwesome name="edit" size={16} color={Colors.surface} />
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <FontAwesome name="trash" size={16} color={Colors.surface} />
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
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
  actionsContainer: {
    padding: 16,
    gap: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  editButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.error,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  deleteButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
