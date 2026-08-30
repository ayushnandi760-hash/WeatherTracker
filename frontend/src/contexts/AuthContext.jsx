import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('name');
    const email = localStorage.getItem('email');
    
    if (token && email) {
      setUser({ token, name, email });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    const { token, name, email: userEmail } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('name', name);
    localStorage.setItem('email', userEmail);
    setUser({ token, name, email: userEmail });
  };

  const register = async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    const { token, name: userName, email: userEmail } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('name', userName);
    localStorage.setItem('email', userEmail);
    setUser({ token, name: userName, email: userEmail });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
