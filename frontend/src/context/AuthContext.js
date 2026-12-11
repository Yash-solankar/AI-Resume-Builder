'use client'; 
import { createContext, useContext, useState, useEffect } from 'react';
import { apiRequest, setAccessToken } from '../lib/api'; // IMPORTANT: Import setAccessToken

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await apiRequest('/resumes'); 
        if (response && !response.error) {
          setUser({ id: 'user-loaded' }); 
        } else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuthStatus();
  }, []);

  // 1. Define the login function
  const login = (token) => {
    setAccessToken(token); // Save token in memory
    setUser({ id: 'user-loaded' }); // Update React state
  };

  // 2. Define the logout function
  const logout = async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' }); // Tell backend to clear cookie
    } catch (e) {
      console.error(e);
    }
    setAccessToken('');
    setUser(null);
  };

  const value = {
    user,
    setUser,
    loading,
    isLoggedIn: !!user,
    login,   // 3. Export login
    logout,  // 4. Export logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : <div className="h-screen w-screen flex items-center justify-center bg-slate-50 text-slate-500">Loading session...</div>}
    </AuthContext.Provider>
  );
};