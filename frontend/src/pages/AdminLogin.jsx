
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  Heart
} from 'lucide-react';

const API_URL =
  process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const loginResponse = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: username,
          password: password
        })
      });

      const loginData = await loginResponse.json();

      if (!loginResponse.ok) {
        throw new Error(loginData.detail || 'Invalid email or password');
      }

      const token = loginData.access_token;

      if (!token) {
        throw new Error('Login failed. Authentication token not received.');
      }

      const profileResponse = await fetch(`${API_URL}/api/auth/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const userData = await profileResponse.json();

      if (!profileResponse.ok) {
        throw new Error('Unable to verify your account.');
      }

      if (userData.role !== 'admin') {
        throw new Error('Access denied. Admin account only.');
      }

      localStorage.setItem('userToken', token);
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('isAdminLoggedIn', 'true');

      navigate('/admin');

    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-wrapper">

        <div className="admin-login-brand">
          <div className="admin-login-logo">
            <Heart size={30} fill="currentColor" />
          </div>
          <h2>Feed The Hunger</h2>
          <p>Making every meal count.</p>
        </div>

        <div className="admin-login-card">
          <div className="admin-login-heading">
            <div className="admin-shield-icon">
              <ShieldCheck size={30} />
            </div>
            <h1>Welcome Back</h1>
            <p>Sign in to access your admin dashboard</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="admin-login-field">
              <label>Email</label>
              <div className="admin-login-input-wrap">
                <User size={19} />
                <input
                  type="email"
                  placeholder="Enter your admin email"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
                  required
                />
              </div>
            </div>

            <div className="admin-login-field">
              <label>Password</label>
              <div className="admin-login-input-wrap">
                <LockKeyhole size={19} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  required
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="admin-login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="admin-login-submit"
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Login to Dashboard'}
            </button>
          </form>

          <div className="admin-login-secure">
            <ShieldCheck size={16} />
            <span>Admin access only</span>
          </div>
        </div>

        <Link to="/" className="admin-login-back">
          ← Back to Home
        </Link>

        <p className="admin-login-copyright">
          © 2026 Feed The Hunger. Together we can fight hunger.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
