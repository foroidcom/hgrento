import { router } from 'expo-router';
import React from 'react';
import Toast from 'react-native-toast-message';

import TenantForm from '@/components/tenant/TenantForm';
import { storage } from '@/lib/storage';
import { Tenant } from '@/lib/types';

export default function AddTenantScreen() {
  const handleSave = async (tenantData: Omit<Tenant, 'id'>) => {
    try {
      const tenant: Tenant = {
        ...tenantData,
        id: Date.now().toString(),
      };

      const tenants = await storage.getTenants();
      tenants.push(tenant);
      await storage.saveTenants(tenants);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Tenant added successfully',
      });

      router.back();
    } catch (error) {
      throw error; // Let TenantForm handle the error display
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <TenantForm
      onSave={handleSave}
      onCancel={handleCancel}
      title="Add New Tenant"
      saveButtonText="Save Tenant"
    />
  );
}
