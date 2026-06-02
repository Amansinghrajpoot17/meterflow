import express from 'express';
import { authenticateApiKey } from '../middleware/auth.js';
import { users } from '../data/users.js';

const router = express.Router();

router.get('/dashboard', authenticateApiKey, (req, res) => {
  const { role, email, plan, credits } = req.user;
  const isAdmin = role === 'admin';

  if (isAdmin) {
    // Admin dashboard - system-wide billing summary
    const totalUsers = users.size;
    const proUsers = Array.from(users.values()).filter(u => u.plan === 'pro').length;
    const totalRevenue = Array.from(users.values()).reduce((sum, u) => {
      return sum + (u.invoices.reduce((invSum, inv) => invSum + inv.amount, 0) || 0);
    }, 0);

    const data = {
      metrics: [
        { name: 'Total Users', value: totalUsers },
        { name: 'Pro Users', value: proUsers },
        { name: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}` },
        { name: 'Free Tier Usage', value: `${Math.round((totalUsers - proUsers) / totalUsers * 100)}%` }
      ],
      billingSummary: {
        plans: {
          free: Array.from(users.values()).filter(u => u.plan === 'free').length,
          pro: proUsers
        },
        avgCredits: Math.round(Array.from(users.values()).reduce((sum, u) => sum + u.credits, 0) / totalUsers)
      }
    };
    res.json(data);
  } else {
    // User dashboard - personal billing
    const totalInvoices = req.user.invoices?.length || 0;
    const totalSpent = req.user.invoices?.reduce((sum, inv) => sum + inv.amount, 0) || 0;

    const data = {
      metrics: [
        { name: 'Your Plan', value: plan.toUpperCase() },
        { name: 'Credits Left', value: credits },
        { name: 'Invoices', value: totalInvoices },
        { name: 'Total Spent', value: `$${totalSpent.toFixed(2)}` }
      ],
      usage: {
        percentage: Math.min((100 - (credits / 10000 * 100)), 100), // Assuming max 10k for free
        planDetails: plan === 'pro' ? 'Unlimited credits, priority support' : '100 credits/month'
      }
    };
    res.json(data);
  }
});

export default router;

