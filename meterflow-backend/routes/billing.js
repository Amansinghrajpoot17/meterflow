import express from 'express';
import { authenticateApiKey } from '../middleware/auth.js';
import { updateUserBilling, users, findUserByEmail } from '../data/users.js';

const router = express.Router();

// GET /api/billing - Get billing info (role-based)
router.get('/billing', authenticateApiKey, (req, res) => {
  const { role, email } = req.user;

  if (role === 'admin') {
    // Admin: all users billing summary
    const summary = Array.from(users.values()).map(({ email, plan, credits, subscriptionId, invoices }) => ({
      email,
      plan,
      credits,
      subscriptionId,
      invoicesCount: invoices.length
    }));
    res.json({ summary });
  } else {
    // User: own billing
    const user = users.get(email);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const { plan, credits, subscriptionId, invoices } = user;
    res.json({ 
      plan, 
      credits, 
      subscriptionId, 
      invoices,
      nextInvoiceDue: subscriptionId ? new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0] : null
    });
  }
});

// POST /api/billing/subscribe - Subscribe to plan
router.post('/billing/subscribe', authenticateApiKey, (req, res) => {
  const { plan } = req.body; // 'pro'
  const { email, role } = req.user;

  if (role !== 'admin' && users.get(email).plan === 'pro') {
    return res.status(400).json({ error: 'Already on Pro plan' });
  }

  const prices = { pro: 29.99 };
  if (!prices[plan]) return res.status(400).json({ error: 'Invalid plan' });

  const subscriptionId = `sub_${Date.now()}`;
  const invoice = {
    id: `inv_${Date.now()}`,
    amount: prices[plan],
    date: new Date().toISOString().split('T')[0],
    status: 'paid'
  };

  const updates = {
    plan,
    credits: plan === 'pro' ? 10000 : 100,
    subscriptionId,
    invoices: [...(users.get(email)?.invoices || []), invoice]
  };

  const updated = updateUserBilling(email, updates);
  if (!updated) return res.status(500).json({ error: 'Update failed' });

  res.json({ 
    message: `Subscribed to ${plan.toUpperCase()} plan`,
    details: updated 
  });
});

// PUT /api/billing/usage - Meter API usage (deduct credits)
router.put('/billing/usage', authenticateApiKey, (req, res) => {
  const { amount } = req.body; // credits to deduct
  const { email } = req.user;

  if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' });

  const user = users.get(email);
  if (!user || user.credits < amount) {
    return res.status(402).json({ error: 'Insufficient credits' });
  }

  const updated = updateUserBilling(email, { credits: user.credits - amount });
  res.json({ message: 'Usage metered', remaining: updated.credits });
});

// GET /api/billing/invoices - List invoices (role-based)
router.get('/billing/invoices', authenticateApiKey, (req, res) => {
  const { role, email } = req.user;

  if (role === 'admin') {
    // Admin sees all invoices
    const allInvoices = Array.from(users.values()).flatMap(u => u.invoices.map(inv => ({ ...inv, email: u.email })));
    res.json({ invoices: allInvoices });
  } else {
    // User sees own
    const userInvoices = users.get(email)?.invoices || [];
    res.json({ invoices: userInvoices });
  }
});

export default router;
