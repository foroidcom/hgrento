import DateTimePicker from '@react-native-community/datetimepicker';
import { format, parse } from 'date-fns';
import React, { useState } from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Toast from 'react-native-toast-message';

import { Colors } from '@/constants/Colors';
import { Tenant } from '@/lib/types';

interface TenantFormProps {
  initialData?: Tenant;
  onSave: (tenant: Omit<Tenant, 'id'>) => Promise<void>;
  onCancel: () => void;
  title: string;
  saveButtonText: string;
}

export default function TenantForm({ 
  initialData, 
  onSave, 
  onCancel, 
  title, 
  saveButtonText 
}: TenantFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [property, setProperty] = useState(initialData?.property || '');
  const [annualRent, setAnnualRent] = useState(
    initialData?.annualRent ? initialData.annualRent.toString() : ''
  );
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [dueDate, setDueDate] = useState(() => {
    if (initialData?.dueDate) {
      try {
        return parse(initialData.dueDate, 'yyyy-MM-dd', new Date());
      } catch {
        return new Date();
      }
    }
    return new Date();
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    // Simple validation
    if (!name.trim() || !annualRent.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please fill in name and annual rent',
      });
      return;
    }

    const rentAmount = parseFloat(annualRent);
    if (isNaN(rentAmount) || rentAmount <= 0) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please enter a valid rent amount',
      });
      return;
    }

    setLoading(true);

    try {
      const tenantData: Omit<Tenant, 'id'> = {
        name: name.trim(),
        property: property.trim(),
        annualRent: rentAmount,
        dueDate: format(dueDate, 'yyyy-MM-dd'),
        phone: phone.trim(),
        status: initialData?.status || 'pending',
      };

      await onSave(tenantData);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to save tenant',
      });
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Name *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter tenant name"
            placeholderTextColor={Colors.textLight}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Property</Text>
          <TextInput
            style={styles.input}
            value={property}
            onChangeText={setProperty}
            placeholder="Enter property address"
            placeholderTextColor={Colors.textLight}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Annual Rent (₦) *</Text>
          <TextInput
            style={styles.input}
            value={annualRent}
            onChangeText={setAnnualRent}
            placeholder="Enter annual rent amount"
            placeholderTextColor={Colors.textLight}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Due Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dateText}>
              {format(dueDate, 'MMM dd, yyyy')}
            </Text>
          </TouchableOpacity>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={dueDate}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            placeholderTextColor={Colors.textLight}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onCancel}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveButtonText}>
              {loading ? 'Saving...' : saveButtonText}
            </Text>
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
  form: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 24,
    textAlign: 'center',
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: Colors.surface,
    color: Colors.text,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    backgroundColor: Colors.surface,
  },
  dateText: {
    fontSize: 16,
    color: Colors.text,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
