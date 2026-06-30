import { useState } from 'react';
import { login } from './api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('Test@1234');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const token = await login(email, password);
      onLogin(token);
    } catch (err) {
      setError('Invalid credentials or server not reachable.');
    }
  }

  return (
    <div style={{ maxWidth: 360, margin: '4rem auto', padding: '1.5rem', border: '1px solid #ddd', borderRadius: 12 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 16 }}>Analytics dashboard</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: 10, cursor: 'pointer' }}>
          Sign in
        </button>
        {error && <p style={{ color: 'red', fontSize: 13, marginTop: 8, textAlign: 'center' }}>{error}</p>}
      </form>
    </div>
  );
}
