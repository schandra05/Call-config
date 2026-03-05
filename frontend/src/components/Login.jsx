import React, { useState } from 'react';
import '../styles/login.css';

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validCredentials = {
    'shruthi@cta.com': 'shruthi123',
    'abhilash@cta.com': 'abhilash123',
    'surya@cta.com': 'surya123',
    'admin@cta.com': 'admin123'
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setEmailError('');
    setPasswordError('');

    if (!username.endsWith('@cta.com')) {
      setEmailError('Invalid username');
      return;
    }

    if (validCredentials[username] !== password) {
      setPasswordError('Incorrect password');
      return;
    }

    onLoginSuccess(username.split('@')[0]);
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-header">
          <div className="logo">📞</div>
          <h1 className="app-title">Call Tracker</h1>
          <p className="welcome-text">Welcome to CTA</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username / Email</label>
            <input
              type="email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your email"
              required
            />
            {emailError && <span className="error-text">{emailError}</span>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            {passwordError && <span className="error-text">{passwordError}</span>}
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;