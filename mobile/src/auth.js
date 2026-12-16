import { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { api, setOnExpired } from './api';

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const clear = async () => { await SecureStore.deleteItemAsync('token'); setUser(null); };

  useEffect(() => {
    setOnExpired(clear);
    api('/me').then(setUser).catch(() => {}).finally(() => setReady(true));
  }, []);

  const login = async (email, password) => {
    const data = await api('/login', 'POST', { email, password });
    await SecureStore.setItemAsync('token', data.token);
    setUser(data.user);
  };
  const logout = async () => { await api('/logout', 'POST').catch(() => {}); await clear(); };

  return <Ctx.Provider value={{ user, ready, login, logout }}>{children}</Ctx.Provider>;
}
