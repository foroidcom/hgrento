// Data types for Rent Flow HQ

export interface Tenant {
  id: string;
  name: string;
  property: string;
  annualRent: number;
  dueDate: string;
  phone: string;
  status: 'paid' | 'pending';
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  property: string;
  status: 'paid' | 'pending';
}

export interface Contact {
  id: string;
  name: string;
  service: string;
  phone: string;
}
