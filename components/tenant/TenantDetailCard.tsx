import { format, parse } from 'date-fns';
import React from 'react';
import {
    StyleSheet,
    Text,
    View
} from 'react-native';

import { Colors } from '@/constants/Colors';
import { Tenant } from '@/lib/types';

interface TenantDetailCardProps {
  tenant: Tenant;
}

export default function TenantDetailCard({ tenant }: TenantDetailCardProps) {
  const formatDate = (dateString: string) => {
    try {
      const date = parse(dateString, 'yyyy-MM-dd', new Date());
      return format(date, 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{tenant.name}</Text>
        <View style={[
          styles.statusBadge,
          tenant.status === 'paid' ? styles.paidBadge : styles.pendingBadge
        ]}>
          <Text style={[
            styles.statusText,
            tenant.status === 'paid' ? styles.paidText : styles.pendingText
          ]}>
            {tenant.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        {tenant.property ? (
          <View style={styles.detailRow}>
            <Text style={styles.label}>Property:</Text>
            <Text style={styles.value}>{tenant.property}</Text>
          </View>
        ) : null}

        <View style={styles.detailRow}>
          <Text style={styles.label}>Annual Rent:</Text>
          <Text style={styles.rentValue}>₦{tenant.annualRent.toLocaleString()}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Due Date:</Text>
          <Text style={styles.value}>{formatDate(tenant.dueDate)}</Text>
        </View>

        {tenant.phone ? (
          <View style={styles.detailRow}>
            <Text style={styles.label}>Phone:</Text>
            <Text style={styles.value}>{tenant.phone}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 20,
    margin: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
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
  detailsContainer: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textLight,
  },
  value: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
    textAlign: 'right',
  },
  rentValue: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    flex: 1,
    textAlign: 'right',
  },
});
