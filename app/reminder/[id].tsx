import { FontAwesome } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import { Colors } from '@/constants/Colors';
import { formatDate, generateAndShareReminder } from '@/lib/pdfUtils';
import { storage } from '@/lib/storage';
import { Tenant } from '@/lib/types';

export default function ReminderLetterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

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
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAndShare = async () => {
    if (!tenant) return;

    setGenerating(true);
    try {
      await generateAndShareReminder(tenant);
      
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Reminder letter generated and shared successfully',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to generate reminder letter',
      });
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading tenant...</Text>
      </View>
    );
  }

  if (!tenant) {
    return (
      <View style={styles.errorContainer}>
        <FontAwesome name="exclamation-triangle" size={48} color={Colors.error} />
        <Text style={styles.errorText}>Tenant not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <FontAwesome name="file-text-o" size={48} color={Colors.primary} />
        <Text style={styles.title}>Rent Payment Reminder</Text>
        <Text style={styles.subtitle}>Generate PDF reminder letter for {tenant.name}</Text>
      </View>

      <View style={styles.previewCard}>
        <Text style={styles.previewTitle}>Letter Preview</Text>
        
        <View style={styles.previewContent}>
          <Text style={styles.previewText}>
            Dear {tenant.name},{'\n\n'}
            This is a friendly reminder regarding your annual rent payment.{'\n\n'}
          </Text>
          
          <View style={styles.detailsPreview}>
            <Text style={styles.detailLabel}>Tenant: <Text style={styles.detailValue}>{tenant.name}</Text></Text>
            {tenant.property && (
              <Text style={styles.detailLabel}>Property: <Text style={styles.detailValue}>{tenant.property}</Text></Text>
            )}
            <Text style={styles.detailLabel}>Annual Rent: <Text style={styles.rentValue}>₦{tenant.annualRent.toLocaleString()}</Text></Text>
            <Text style={styles.detailLabel}>Due Date: <Text style={styles.detailValue}>{formatDate(tenant.dueDate)}</Text></Text>
            {tenant.phone && (
              <Text style={styles.detailLabel}>Contact: <Text style={styles.detailValue}>{tenant.phone}</Text></Text>
            )}
          </View>
          
          <Text style={styles.previewText}>
            {'\n'}Please ensure payment is made by the due date.{'\n\n'}
            Thank you for your prompt attention.{'\n'}
            Property Management
          </Text>
        </View>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[styles.generateButton, generating && styles.generateButtonDisabled]}
          onPress={handleGenerateAndShare}
          disabled={generating}
        >
          {generating ? (
            <>
              <ActivityIndicator size="small" color={Colors.surface} />
              <Text style={styles.generateButtonText}>Generating...</Text>
            </>
          ) : (
            <>
              <FontAwesome name="share" size={16} color={Colors.surface} />
              <Text style={styles.generateButtonText}>Generate & Share PDF</Text>
            </>
          )}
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
    marginTop: 16,
    fontSize: 16,
    color: Colors.textLight,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 32,
  },
  errorText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.error,
    textAlign: 'center',
  },
  header: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textLight,
    marginTop: 8,
    textAlign: 'center',
  },
  previewCard: {
    backgroundColor: Colors.surface,
    margin: 16,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  previewContent: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  previewText: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
  detailsPreview: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 8,
    marginVertical: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 8,
    fontWeight: '600',
  },
  detailValue: {
    color: Colors.text,
    fontWeight: 'normal',
  },
  rentValue: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
  actionContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 12,
  },
  generateButtonDisabled: {
    opacity: 0.6,
  },
  generateButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
