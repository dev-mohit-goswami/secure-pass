import { createContext, useContext, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { api, getToken, setToken } from './api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getToken()) { setReady(true); return; }
    api.me().then(setUser).catch(() => setToken(null)).finally(() => setReady(true));
  }, []);

  // A 401 from any request (expired token) signs the user out.
  useEffect(() => {
    const off = () => setUser(null);
    window.addEventListener('pg-unauthorized', off);
    return () => window.removeEventListener('pg-unauthorized', off);
  }, []);

  const finish = (res) => { setToken(res.token); setUser(res.user); };
  const value = {
    user, ready, setUser,
    login: async (b) => finish(await api.login(b)),
    register: async (b) => finish(await api.register(b)),
    logout: () => { setToken(null); setUser(null); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function Protected({ children }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <p className="p-10 text-center text-ink/60">Loading…</p>;
  return user ? children : <Navigate to="/login" state={{ from: loc.pathname }} replace />;
}
