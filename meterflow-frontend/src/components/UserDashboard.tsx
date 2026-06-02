import { useState, useEffect } from 'react';
import DashboardCards from './Dashboardcards';
import { getBillingInfo, getInvoices, subscribeToPlan } from '../services/api';
import type { BillingInfo, Invoice } from '../types/user';

export default function UserDashboard() {
  const [billingInfo, setBillingInfo] = useState<BillingInfo | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [billingRes, invoicesRes] = await Promise.all([
          getBillingInfo(),
          getInvoices()
        ]);
        setBillingInfo(billingRes.data);
        setInvoices(invoicesRes.data.invoices);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleUpgrade = async () => {
    if (!billingInfo || billingInfo.plan === 'pro') return;

    setSubscribing(true);
    setError('');
    try {
      await subscribeToPlan('pro');
      // Refresh data
      const [billingRes] = await Promise.all([
        getBillingInfo()
      ]);
      setBillingInfo(billingRes.data);
      alert('Upgraded to Pro plan!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Upgrade failed');
    } finally {
      setSubscribing(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
          <p className="text-gray-600 mt-2">Monitor your billing, API usage, and manage your account.</p>
        </div>
        
        <DashboardCards />
        
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Billing Status */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Billing & Plan</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Plan</label>
                <div className={`p-4 rounded-xl ${
                  billingInfo?.plan === 'pro' 
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200' 
                    : 'bg-gray-50 border-2 border-gray-200'
                }`}>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold capitalize text-gray-900">{billingInfo?.plan}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      billingInfo?.plan === 'pro' ? 'bg-green-500 text-white' : 'bg-purple-100 text-purple-800'
                    }`}>
                      Active
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Credits: <span className="font-mono">{billingInfo?.credits?.toLocaleString()}</span>
                  </p>
                </div>
              </div>
              {billingInfo?.plan !== 'pro' && (
                <button 
                  onClick={handleUpgrade}
                  disabled={subscribing}
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 disabled:opacity-50 transition-all shadow-lg"
                >
                  {subscribing ? 'Upgrading...' : 'Upgrade to Pro ($29.99/mo)'}
                </button>
              )}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}
            </div>
          </div>

          {/* Invoices */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Invoices ({invoices.length})</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {invoices.slice(0, 5).map((invoice) => (
                <div key={invoice.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border">
                  <div>
                    <p className="font-medium text-gray-900">Invoice #{invoice.id.slice(-6)}</p>
                    <p className="text-sm text-gray-500">{invoice.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${invoice.amount.toFixed(2)}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      invoice.status === 'paid' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {invoice.status}
                    </span>
                  </div>
                </div>
              ))}
              {invoices.length === 0 && (
                <p className="text-gray-500 text-center py-12">No invoices. Upgrade to see billing history.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

