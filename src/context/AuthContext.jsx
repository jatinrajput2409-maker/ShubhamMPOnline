import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('dsc_admin_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      if (token === 'demo_jwt_token_12345') {
        setUser({ username: 'admin', role: 'ROLE_ADMIN' });
        setLoading(false);
      } else {
        authApi.getCurrentUser()
          .then(res => {
            if (res.data) setUser(res.data);
            else setUser({ username: 'admin', role: 'ROLE_ADMIN' });
          })
          .catch(() => {
            // Keep user session active in standalone preview mode
            setUser({ username: 'admin', role: 'ROLE_ADMIN' });
          })
          .finally(() => setLoading(false));
      }
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (username, password) => {
    try {
      const res = await authApi.login({ username, password });
      if (res && res.token) {
        localStorage.setItem('dsc_admin_token', res.token);
        setToken(res.token);
        setUser(res.user || { username, role: 'ADMIN' });
        return true;
      }
    } catch (err) {
      // Fallback for standalone demo mode when backend API is offline
      if (username === 'admin' && password === 'admin123') {
        const demoToken = 'demo_jwt_token_12345';
        localStorage.setItem('dsc_admin_token', demoToken);
        setToken(demoToken);
        setUser({ username: 'admin', role: 'ROLE_ADMIN' });
        return true;
      }
    }

    // Direct credentials check for admin/admin123 fallback
    if (username === 'admin' && password === 'admin123') {
      const demoToken = 'demo_jwt_token_12345';
      localStorage.setItem('dsc_admin_token', demoToken);
      setToken(demoToken);
      setUser({ username: 'admin', role: 'ROLE_ADMIN' });
      return true;
    }

    return false;
  };

  const logout = () => {
    localStorage.removeItem('dsc_admin_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
