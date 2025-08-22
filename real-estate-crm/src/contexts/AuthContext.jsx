import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setupInterceptors } from '../services/api';
import {jwtDecode} from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Setup interceptors once
  useEffect(() => {
    setupInterceptors(navigate);
  }, [navigate]);

  // Load user from token on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedUser = jwtDecode(token);
        setUser(decodedUser);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.clear();
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/token/', { username, password });
      const { access, refresh } = response.data;

      if (!access || !refresh) throw new Error('Invalid token response');

      localStorage.setItem('token', access);
      localStorage.setItem('refreshToken', refresh);
      api.defaults.headers.common['Authorization'] = `Bearer ${access}`;

      const decodedUser = jwtDecode(access);
      setUser(decodedUser);

      // Navigate based on role
      const role = decodedUser.role?.toLowerCase();
      switch (role) {
        case 'admin':
          navigate('/dashboard/admin');
          break;
        case 'manager':
          navigate('/dashboard/manager');
          break;
        case 'agent':
          navigate('/dashboard/agent');
          break;
        default:
          navigate('/');
          break;
      }
    } catch (err) {
      console.error('Login failed:', err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
