import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export interface User { name: string; email: string; onboarded: boolean }
interface Ctx {
  user: User | null;
  ready: boolean;
  login: (email: string, name?: string) => void;
  logout: () => void;
  completeOnboarding: () => void;
}

const AppCtx = createContext<Ctx | null>(null);
const KEY = 'futurepath:user';

export function navigate(path: string) {
  window.location.hash = '#' + path;
}

export function useHashRoute(): string {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch { /* abaikan */ }
    const t = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(t);
  }, []);

  const persist = (u: User | null) => {
    try {
      if (u) localStorage.setItem(KEY, JSON.stringify(u));
      else localStorage.removeItem(KEY);
    } catch { /* abaikan */ }
  };

  const login = useCallback((email: string, name?: string) => {
    const u = { name: name || email.split('@')[0], email, onboarded: false };
    setUser(u); persist(u);
    navigate('/onboarding');
  }, []);
  const logout = useCallback(() => { setUser(null); persist(null); navigate('/'); }, []);
  const completeOnboarding = useCallback(() => {
    setUser((u) => {
      if (!u) return u;
      const n = { ...u, onboarded: true };
      persist(n);
      return n;
    });
    navigate('/app');
  }, []);

  return <AppCtx.Provider value={{ user, ready, login, logout, completeOnboarding }}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp harus dipakai di dalam AppProvider');
  return c;
}
