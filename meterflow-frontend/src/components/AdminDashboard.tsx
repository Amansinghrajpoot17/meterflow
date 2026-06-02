import { useState, useEffect } from 'react';
import DashboardCards from './Dashboardcards';
import { getBillingInfo, getInvoices, getDashboardData } from '../services/api';
import type { BillingSummary } from '../types/user';

export default function AdminDashboard() {
  const [billingSummary, setBillingSummary] = useState<BillingSummary[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [billingRes, invoicesRes, dashboardRes] = await Promise.all([
          getBillingInfo(),
          getInvoices(),
          getDashboardData()
        ]);
        setBillingSummary(billingRes.data.summary || []);
        setInvoices(invoicesRes.data.invoices || []);
        setDashboardData(dashboardRes.data);
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage users, monitor system-wide billing, and configure settings.</p>
        </div>
        
<DashboardCards />
        
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Billing Management */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Billing Overview</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Plan</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Credits</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Invoices</th>
                  </tr>
                </thead>
                <tbody>
                  {billingSummary.map((user, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{user.email}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.plan === 'pro' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {user.plan.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4">{user.credits}</td>
                      <td className="py-3 px-4">{user.invoicesCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Invoices */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Invoices</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {invoices.slice(0, 5).map((invoice: any) => (
                <div key={invoice.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-900">{invoice.email || 'N/A'}</p>
                    <p className="text-sm text-gray-500">ID: {invoice.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">${invoice.amount.toFixed(2)}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      invoice.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {invoice.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {invoices.length === 0 && <p className="text-gray-500 text-center py-8">No invoices yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

