import { Expense, Tenant } from './types';

export interface DashboardMetrics {
  totalTenants: number;
  pendingPayments: number;
  expectedRevenue: number;
  collectedRevenue: number;
  totalExpenses: number;
}

export const calculateDashboardMetrics = (tenants: Tenant[], expenses: Expense[]): DashboardMetrics => {
  // Calculate tenant metrics
  const totalTenants = tenants.length;
  const pendingPayments = tenants.filter(tenant => tenant.status === 'pending').length;
  const expectedRevenue = tenants.reduce((sum, tenant) => sum + tenant.annualRent, 0);
  const collectedRevenue = tenants
    .filter(tenant => tenant.status === 'paid')
    .reduce((sum, tenant) => sum + tenant.annualRent, 0);

  // Calculate expense metrics
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return {
    totalTenants,
    pendingPayments,
    expectedRevenue,
    collectedRevenue,
    totalExpenses,
  };
};

export const formatCurrency = (amount: number): string => {
  return `₦${amount.toLocaleString()}`;
};
