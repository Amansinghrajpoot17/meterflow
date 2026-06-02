import express from 'express';
import bcrypt from 'bcryptjs';
import { saveUser, findUserByEmail, findUserByApiKey } from '../data/users.js';
import { authenticateApiKey } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  if (findUserByEmail(email)) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const apiKey = 'mf_' + Math.random().toString(36).substring(2, 15);
  const hashedKey = await bcrypt.hash(apiKey, 10);

  saveUser(email, hashedKey, 'user', 'free', 100);

  res.json({ 
    message: 'User registered successfully', 
    apiKey 
  });
});

router.post('/admin/register', authenticateApiKey, async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  if (findUserByEmail(email)) {
    return res.status(400).json({ error: 'User already exists' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin only' });
  }

  const apiKey = 'mf_admin_' + Math.random().toString(36).substring(2, 15);
  const hashedKey = await bcrypt.hash(apiKey, 10);

  saveUser(email, hashedKey, 'admin', 'pro', 999999);

  res.json({ 
    message: 'Admin user registered successfully', 
    apiKey 
  });
});

router.post('/login', async (req, res) => {
  const { apiKey } = req.body;

  if (!apiKey) {
    return res.status(400).json({ error: 'API key required' });
  }

  const user = findUserByApiKey(apiKey);

  if (!user) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  res.json({ 
    message: 'Login successful',
    user: { email: user.email, role: user.role }
  });
});

export default router;

