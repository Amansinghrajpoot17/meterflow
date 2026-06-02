export let users = new Map();

// Sample data - reset on restart
const seedData = [
  {
    email: 'admin@meterflow.com',
    hashedKey: '$2a$10$samplehashforadmin', // bcrypt.hash('mf_admin123', 10)
    role: 'admin',
    plan: 'pro',
    credits: 999999,
    subscriptionId: 'sub_admin_001',
    invoices: [
      { id: 'inv_001', amount: 99.99, date: '2024-01-01', status: 'paid' }
    ]
  },
  {
    email: 'user1@example.com',
    hashedKey: '$2a$10$samplehashforuser1', // bcrypt.hash('mf_user123', 10)
    role: 'user',
    plan: 'free',
    credits: 100,
    subscriptionId: null,
    invoices: []
  },
  {
    email: 'user2@example.com',
    hashedKey: '$2a$10$samplehashforuser2', // bcrypt.hash('mf_pro123', 10)
    role: 'user',
    plan: 'pro',
    credits: 5000,
    subscriptionId: 'sub_pro_001',
    invoices: [
      { id: 'inv_002', amount: 29.99, date: '2024-02-01', status: 'paid' }
    ]
  }
];

seedData.forEach(user => {
  const { email, hashedKey, role, plan, credits, subscriptionId, invoices } = user;
  users.set(email, { hashedKey, role, plan, credits, subscriptionId, invoices: [...invoices] });
});

export const saveUser = (email, hashedKey, role = 'user', plan = 'free', credits = 100, subscriptionId = null, invoices = []) => {
  users.set(email, { hashedKey, role, plan, credits, subscriptionId, invoices });
};

export const findUserByEmail = (email) => users.get(email);

export const findUserByApiKey = (hashedKey) => {
  for (const [email, data] of users) {
    if (data.hashedKey === hashedKey) return { email, ...data };
  }
  return null;
};

export const updateUserBilling = (email, updates) => {
  const user = users.get(email);
  if (user) {
    Object.assign(user, updates);
    users.set(email, user);
    return user;
  }
  return null;
};

