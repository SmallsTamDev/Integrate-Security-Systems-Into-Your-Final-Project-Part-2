import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Load persisted session (e.g., OAuth token) on mount
  useEffect(() => {
    const token = localStorage.getItem('oauth_token');
    const profile = localStorage.getItem('user_profile');
    if (token && profile) {
      setIsAuthenticated(true);
      setUser(JSON.parse(profile));
    }
  }, []);

  async function login() {
    const mockToken = 'mock-oauth-token';
    const mockUser = { name: 'Jessi', email: 'jessi@example.com' };
    localStorage.setItem('oauth_token', mockToken);
    localStorage.setItem('user_profile', JSON.stringify(mockUser));
     setIsAuthenticated(true);
    setUser(mockUser);

  // Redirect to home/dashboard after login
  window.location.href = '/';
}

  function logout() {
    localStorage.removeItem('oauth_token');
    localStorage.removeItem('user_profile');
    setIsAuthenticated(false);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}