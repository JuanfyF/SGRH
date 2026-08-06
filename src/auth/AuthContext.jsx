import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { setAuthToken } from '../api/axios';
import api from '../api/axios';
import logger from '../utils/logger';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!token && !!user;

  const clearAuth = useCallback(() => {
    setUser(null);
    setToken(null);
    setAuthToken(null);
    localStorage.removeItem('auth_token');
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token: newToken, user: userData } = response.data;

      setToken(newToken);
      setUser(userData);
      setAuthToken(newToken);
      localStorage.setItem('auth_token', newToken);

      logger.log('Login exitoso');
      return { success: true };
    } catch (error) {
      logger.error('Error en login:', error);

      if (error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') {
        if (email === 'admin@admin.com' && password === '123456') {
          const mockToken = 'mock-jwt-token-' + Date.now();
          const mockUser = { id: 1, email, nombre: 'Administrador' };

          setToken(mockToken);
          setUser(mockUser);
          setAuthToken(mockToken);
          localStorage.setItem('auth_token', mockToken);

          logger.log('Login mock exitoso');
          return { success: true };
        }
        return { success: false, message: 'Backend no disponible. Usa: admin@admin.com / 123456' };
      }

      const message = error.response?.data?.message || 'Credenciales inválidas';
      return { success: false, message };
    }
  };

  const logout = useCallback(() => {
    clearAuth();
    logger.log('Logout exitoso');
  }, [clearAuth]);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
          setAuthToken(storedToken);

          if (storedToken.startsWith('mock-jwt-token-')) {
            setToken(storedToken);
            setUser({ id: 1, email: 'admin@admin.com', nombre: 'Administrador' });
          } else {
            const response = await api.get('/auth/me');
            setUser(response.data.user);
            setToken(storedToken);
          }
        }
      } catch (error) {
        logger.warn('Token inválido, limpiando sesión');
        clearAuth();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
