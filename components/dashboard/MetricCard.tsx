import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import {
    StyleSheet,
    Text,
    View
} from 'react-native';

import { Colors } from '@/constants/Colors';

interface MetricCardProps {
  title: string;
  value: string;
  icon: keyof typeof FontAwesome.glyphMap;
  color?: string;
}

export default function MetricCard({ title, value, icon, color = Colors.primary }: MetricCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <FontAwesome name={icon} size={24} color={color} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={[styles.value, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    flex: 1,
    minHeight: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textLight,
    flex: 1,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
