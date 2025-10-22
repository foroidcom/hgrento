import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    View
} from 'react-native';
import Toast from 'react-native-toast-message';

import TenantForm from '@/components/tenant/TenantForm';
import { Colors } from '@/constants/Colors';
import { storage } from '@/lib/storage';
import { Tenant } from '@/lib/types';

export default function EditTenantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);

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

  const handleSave = async (tenantData: Omit<Tenant, 'id'>) => {
    if (!tenant) return;

    try {
      const tenants = await storage.getTenants();
      const updatedTenants = tenants.map(t => 
        t.id === tenant.id 
          ? { ...tenantData, id: tenant.id }
          : t
      );
      
      await storage.saveTenants(updatedTenants);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Tenant updated successfully',
      });

      router.back();
    } catch (error) {
      throw error; // Let TenantForm handle the error display
    }
  };

  const handleCancel = () => {
    router.back();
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
    <TenantForm
      initialData={tenant}
      onSave={handleSave}
      onCancel={handleCancel}
      title="Edit Tenant"
      saveButtonText="Update Tenant"
    />
  );
}

const styles = StyleSheet.create({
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
});
