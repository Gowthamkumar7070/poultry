import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { AdminUser } from '@/types';
import { loadJson, saveJson } from '@/utils/storage';

interface AuthContextValue {
  user: AdminUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const AUTH_KEY = 'premium-poultry-admin';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(() => loadJson<AdminUser | null>(AUTH_KEY, null));

  const value = useMemo<AuthContextValue>(() => ({
    user,
    login: async (email, password) => {
      const configuredEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@poultry.local';
      const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'poultry2026';
      const ok = email === configuredEmail && password === configuredPassword;
      if (ok) {
        const nextUser: AdminUser = { email, role: 'owner' };
        setUser(nextUser);
        saveJson(AUTH_KEY, nextUser);
      }
      return ok;
    },
    logout: () => {
      setUser(null);
      saveJson(AUTH_KEY, null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
