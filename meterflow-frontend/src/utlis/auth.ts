import type { User } from '../types/user';

export const setApiKey = (key: string) => {
  localStorage.setItem("apiKey", key);
};

export const getApiKey = (): string | null => {
  return localStorage.getItem("apiKey");
};

export const getRole = (): 'admin' | 'user' | null => {
  return localStorage.getItem("role") as 'admin' | 'user' | null;
};

export const setUser = (user: User) => {
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('role', user.role);
};

export const logout = () => {
  localStorage.removeItem("apiKey");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
};
