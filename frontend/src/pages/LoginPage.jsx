import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      if (mode === 'register') {
        await apiRequest('/auth/register', {
          method: 'POST',
          body: { name, email, password, phone },
        });
      }

      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: { email, password },
      });

      login(data.customer, data.token);
      navigate(data.customer.role === 'agent' ? '/agent' : '/my-parcels');
    } catch (err) {
      setMessage(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card auth-card">
      <h1>{mode === 'login' ? 'Sign In to SwiftParcel' : 'Create Customer Account'}</h1>
      <p className="muted">
        {mode === 'login'
          ? 'Book parcels and track your deliveries in real time.'
          : 'Register as a SwiftParcel customer.'}
      </p>

      <form onSubmit={handleSubmit} className="form-stack">
        {mode === 'register' && (
          <>
            <label>
              Full Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Aarav Patel"
              />
            </label>
            <label>
              Phone
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
              />
            </label>
          </>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="customer@example.com"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="Minimum 6 characters"
          />
        </label>

        {message && <p className="error-text">{message}</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Please wait…' : mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>

      <div className="auth-switch">
        {mode === 'login' ? (
          <button
            type="button"
            className="btn-link"
            onClick={() => {
              setMode('register');
              setMessage('');
            }}
          >
            New customer? Create an account
          </button>
        ) : (
          <button
            type="button"
            className="btn-link"
            onClick={() => {
              setMode('login');
              setMessage('');
            }}
          >
            Already have an account? Sign in
          </button>
        )}
      </div>
    </section>
  );
}
