import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// attach API key automatically
API.interceptors.request.use((config) => {
  const key = localStorage.getItem("apiKey");

  if (key && config.headers) {
    config.headers["x-api-key"] = key;
  }

  return config;
});

// Dashboard
export const getDashboardData = () => API.get('/api/dashboard');

// Billing API
export const getBillingInfo = () => API.get('/api/billing');
export const subscribeToPlan = (plan: string) => API.post('/api/billing/subscribe', { plan });
export const getInvoices = () => API.get('/api/billing/invoices');
export const meterUsage = (amount: number) => API.put('/api/billing/usage', { amount });

// Auth (assuming already exists or add)
export const registerUser = (email: string) => API.post('/api/auth/register', { email });
export const loginUser = (apiKey: string) => API.post('/api/auth/login', { apiKey });

export default API;
