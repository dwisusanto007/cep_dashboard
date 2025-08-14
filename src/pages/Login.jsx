import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import GoogleLoginButton from '../components/GoogleLoginButton';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Check for Google OAuth callback
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    if (urlParams.get('auth') === 'success') {
      const userParam = urlParams.get('user');
      if (userParam) {
        try {
          const user = JSON.parse(decodeURIComponent(userParam));
          localStorage.setItem('isAuth', 'true');
          localStorage.setItem('user', JSON.stringify(user));
          navigate('/admin', { replace: true });
        } catch (error) {
          setError('Error processing Google login');
        }
      }
    }
  }, [location, navigate]);

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem('isAuth') === 'true') {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok && data.message === 'Login successful') {
        // Store user data
        localStorage.setItem('isAuth', 'true');
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/admin', { replace: true });
      } else {
        setError(data.error || 'Username atau password salah');
      }
    } catch (err) {
      setError('Terjadi kesalahan pada server');
    }
  };

  return (
    <div className="login-page" style={{ minHeight: '100vh' }}>
      <div className="login-box">
        <div className="login-logo">
          <a href="#"><b>Admin</b>LTE</a>
        </div>
        <div className="card card-outline card-primary">
          <div className="card-header text-center">
            <h1 className="h4">Sign in to start your session</h1>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-user"></span>
                  </div>
                </div>
              </div>
              <div className="input-group mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock"></span>
                  </div>
                </div>
              </div>
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <div className="row">
                <div className="col-8">
                  <div className="form-check">
                    <input type="checkbox" className="form-check-input" id="rememberMe" />
                    <label className="form-check-label" htmlFor="rememberMe">Remember Me</label>
                  </div>
                </div>
                <div className="col-4">
                  <button type="submit" className="btn btn-primary btn-block">Sign In</button>
                </div>
              </div>
            </form>

            {(import.meta.env.VITE_GOOGLE_CLIENT_ID && import.meta.env.VITE_GOOGLE_CLIENT_ID !== 'your_google_client_id_here') && (
              <div className="social-auth-links text-center mt-3 mb-3">
                <p>- OR -</p>
                <GoogleLoginButton />
              </div>
            )}

            <p className="text-center">
              <a href="#" className="text-center">I forgot my password</a>
            </p>
            <p className="text-center">
              <a href="/register" className="text-center">Register a new membership</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
