import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mustChangePassword, setMustChangePassword] = useState(() => {
    return localStorage.getItem('mustChangePassword') === 'true';
  });

  const api = axios.create({
    baseURL: 'http://localhost:3001/api', // Corrected to match backend port 3001
    withCredentials: true
  });

  const checkAuth = async () => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data.user);
    } catch (error) {
      setUser(null);
      setMustChangePassword(false);
      localStorage.removeItem('mustChangePassword');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    setUser(response.data.user);
    if (response.data.mustChangePassword) {
        setMustChangePassword(true);
        localStorage.setItem('mustChangePassword', 'true');
    } else {
        setMustChangePassword(false);
        localStorage.removeItem('mustChangePassword');
    }
    return response.data;
  };

  const signup = async (name, email, password, child_name, child_age, child_gender, phone) => {
    const response = await api.post('/auth/signup', { name, email, password, child_name, child_age, child_gender, phone });
    setUser(response.data.user);
    return response.data;
  };

  const updateProfile = async (data) => {
    const response = await api.put('/user/profile', data);
    // Refresh user data after update
    await checkAuth();
    return response.data;
  };

  const updatePassword = async (oldPassword, newPassword) => {
    const response = await api.put('/user/password', { oldPassword, newPassword });
    // After successful change, clear the mustChangePassword state
    setMustChangePassword(false);
    localStorage.removeItem('mustChangePassword');
    return response.data;
  };

  const logout = async () => {
    try {
       // We might want a logout endpoint to clear cookies, or just clear locally
       // For now, let's assume a simple local clear or a future logout endpoint
       setUser(null);
       setMustChangePassword(false);
       localStorage.removeItem('mustChangePassword');
    } catch (error) {

      console.error('Logout error', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, api, mustChangePassword }}>
      {children}
    </AuthContext.Provider>
  );
};
