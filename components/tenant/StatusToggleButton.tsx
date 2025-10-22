import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity
} from 'react-native';

import { Colors } from '@/constants/Colors';

interface StatusToggleButtonProps {
  currentStatus: 'paid' | 'pending';
  onToggle: () => void;
  loading?: boolean;
}

export default function StatusToggleButton({ 
  currentStatus, 
  onToggle, 
  loading = false 
}: StatusToggleButtonProps) {
  const isPaid = currentStatus === 'paid';
  const buttonText = isPaid ? 'Mark as Pending' : 'Mark as Paid';
  const buttonColor = isPaid ? Colors.error : Colors.success;

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: buttonColor }, loading && styles.disabled]}
      onPress={onToggle}
      disabled={loading}
    >
      <Text style={styles.buttonText}>
        {loading ? 'Updating...' : buttonText}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
