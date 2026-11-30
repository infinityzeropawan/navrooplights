import { useState } from 'react';
import AnimatedLogo from '../components/AnimatedLogo.jsx';
import AdminPanel from './AdminPanel.jsx';

const AUTH_KEY = 'navroop_admin_auth';
const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || 'admin@navrooplights.com').trim().toLowerCase();
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'NavRoop@2026';

export default function AdminGate() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(AUTH_KEY) === '1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASS) {
      sessionStorage.setItem(AUTH_KEY, '1');
      setAuthed(true);
      setError('');
      return;
    }
    setError('Invalid admin email or password.');
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    setPassword('');
  };

  if (authed) {
    return <AdminPanel onLogout={handleLogout} />;
  }

  return (
    <main
      style={{
        minHeight: '100dvh',
        background: 'radial-gradient(circle at top, #13283f 0%, #091522 65%, #060e18 100%)',
        color: '#eef6ff',
        display: 'grid',
        placeItems: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(14, 26, 43, 0.92)',
          border: '1px solid rgba(122, 203, 212, 0.2)',
          borderRadius: '24px',
          padding: '2.25rem 2rem',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <AnimatedLogo mode="neon" size={86} showWordmark dark />
        </div>

        <h1 style={{ fontSize: '1.25rem', textAlign: 'center', margin: '0 0 0.35rem', color: '#ffffff' }}>
          Admin Studio Login
        </h1>
        <p style={{ fontSize: '0.85rem', textAlign: 'center', color: '#8ea7c2', margin: '0 0 1.5rem' }}>
          Sign in to manage fixtures, pricing, and showroom layout.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.82rem', color: '#c4d7eb' }}>
            <span>Admin Email</span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@navrooplights.com"
              style={{
                height: '44px',
                borderRadius: '10px',
                border: '1px solid rgba(122, 203, 212, 0.25)',
                background: '#08121e',
                color: '#ffffff',
                padding: '0 0.85rem',
                fontSize: '0.95rem',
              }}
            />
          </label>

          <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.82rem', color: '#c4d7eb' }}>
            <span>Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                height: '44px',
                borderRadius: '10px',
                border: '1px solid rgba(122, 203, 212, 0.25)',
                background: '#08121e',
                color: '#ffffff',
                padding: '0 0.85rem',
                fontSize: '0.95rem',
              }}
            />
          </label>

          {error && (
            <p role="alert" style={{ color: '#ff8a8a', fontSize: '0.83rem', margin: 0 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn--primary"
            style={{ width: '100%', height: '46px', marginTop: '0.25rem' }}
          >
            Sign In to Admin
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
          <a href="/" style={{ fontSize: '0.82rem', color: '#8ea7c2', textDecoration: 'none' }}>
            ← Back to NavRoop Lights Website
          </a>
        </div>
      </div>
    </main>
  );
}

