import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as api from './api';

const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => api.currentUser());
  useEffect(() => { api.boot(); setUser(api.currentUser()); }, []);
  const doLogin = useCallback((u, p) => { const r = api.login(u, p); if (r.user) setUser(r.user); return r; }, []);
  const doLogout = useCallback(() => { api.logout(); setUser(null); }, []);
  const refresh = useCallback(() => setUser(api.currentUser()), []);
  return <Ctx.Provider value={{ user, login: doLogin, logout: doLogout, refresh }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);