import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistSession = (token, userData) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(userData));
    setUser(userData);
  };

  const clearSession = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    setUser(null);
  };

  const signup = async (formData) => {
    const response = await api.post('/auth/signup', formData);
    persistSession(response.data.token, response.data.user);
    return response.data;
  };

  const login = async (formData) => {
    const response = await api.post('/auth/login', formData);
    persistSession(response.data.token, response.data.user);
    return response.data;
  };

  const logout = () => {
    clearSession();
  };

  const refreshUser = async () => {
    const response = await api.get('/users/me');
    setUser(response.data.user);
    localStorage.setItem('authUser', JSON.stringify(response.data.user));
    return response.data.user;
  };

  useEffect(() => {
    const bootstrapAuth = async () => {
      const token = localStorage.getItem('authToken');
      const storedUser = localStorage.getItem('authUser');

      if (!token || !storedUser) {
        setLoading(false);
        return;
      }

      try {
        setUser(JSON.parse(storedUser));
        await refreshUser();
      } catch (_error) {
        clearSession();
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      signup,
      login,
      logout,
      refreshUser,
      isAuthenticated: Boolean(user)
    }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
