import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../types/user';
import { getBillingInfo } from '../services/api';

interface UserContextType {
  user: User | null;
  role: 'admin' | 'user' | null;
  billingInfo: any | null;
  loading: boolean;
  setUser: (user: User) => void;
  logout: () => void;
  refreshBilling: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [role, setRole] = useState<'admin' | 'user' | null>(null);
  const [billingInfo, setBillingInfo] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiKey = localStorage.getItem('apiKey');
    const storedRole = localStorage.getItem('role') as 'admin' | 'user' | null;
    const storedUser = localStorage.getItem('user');
    
    if (apiKey && storedRole && storedUser) {
      const parsedUser = JSON.parse(storedUser) as User;
      setUserState(parsedUser);
      setRole(storedRole);
      refreshBilling();
    }
    setLoading(false);
  }, []);

  const refreshBilling = async () => {
    if (!user) return;
    try {
      const res = await getBillingInfo();
      setBillingInfo(res.data);
    } catch (error) {
      console.error('Failed to fetch billing info:', error);
    }
  };

  const setUser = (newUser: User) => {
    const role = newUser.role;
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('role', role);
    setUserState(newUser);
    setRole(role);
    refreshBilling();
  };

  const logout = () => {
    localStorage.removeItem('apiKey');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    setUserState(null);
    setRole(null);
    setBillingInfo(null);
  };

  return (
    <UserContext.Provider value={{ user, role, billingInfo, loading, setUser, logout, refreshBilling }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

