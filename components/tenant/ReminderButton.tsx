import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';

import { Colors } from '@/constants/Colors';

interface ReminderButtonProps {
  tenantId: string;
}

export default function ReminderButton({ tenantId }: ReminderButtonProps) {
  const handlePress = () => {
    router.push(`/reminder/${tenantId}`);
  };

  return (
    <TouchableOpacity style={styles.reminderButton} onPress={handlePress}>
      <FontAwesome name="file-text-o" size={16} color={Colors.surface} />
      <Text style={styles.reminderButtonText}>Generate Reminder</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  reminderButtonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
