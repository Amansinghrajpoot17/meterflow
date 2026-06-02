export interface User {
  email: string;
  apiKey?: string;
  role: 'admin' | 'user';
  plan: 'free' | 'pro';
  credits?: number;
  subscriptionId?: string;
  invoices?: Invoice[];
}

export interface Invoice {
  id: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'failed';
}

export interface BillingInfo {
  plan: 'free' | 'pro';
  credits: number;
  subscriptionId?: string;
  invoices: Invoice[];
  nextInvoiceDue?: string;
}

export interface BillingSummary {
  email: string;
  plan: 'free' | 'pro';
  credits: number;
  subscriptionId?: string;
  invoicesCount: number;
}
