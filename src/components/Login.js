import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Mock login: set fake token + user
    localStorage.setItem('oauth_token', 'mock-oauth-token');
    localStorage.setItem('user_profile', JSON.stringify({ name: 'Jessi' }));

    // Redirect to home (StreamList)
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome to StreamList</h2>
        <p>Please sign in to continue</p>
        <button className="login-btn" onClick={handleLogin}>
          Sign in (mock)
        </button>
      </div>
    </div>
  );
}