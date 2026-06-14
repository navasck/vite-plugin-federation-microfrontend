import { useState, type FormEvent } from 'react';
import { Button, Card } from '@mfe/ui';
import { pageTitle } from '@mfe/configs';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setMessage(`✅ Signed in as ${email}`);
    } else {
      setMessage('⚠️ Please fill in all fields.');
    }
  };

  return (
    <section style={{ padding: '2rem', maxWidth: 440, margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>
        🔐 {pageTitle('Login')}
      </h2>

      <Card>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                padding: '0.6rem 0.75rem',
                border: '1px solid #cbd5e1',
                borderRadius: 8,
                fontSize: '1rem',
              }}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                padding: '0.6rem 0.75rem',
                border: '1px solid #cbd5e1',
                borderRadius: 8,
                fontSize: '1rem',
              }}
            />
          </label>

          <Button type="submit">Sign in</Button>

          {message && (
            <p style={{ fontSize: '0.875rem', color: '#0f172a' }}>{message}</p>
          )}
        </form>
      </Card>
    </section>
  );
}
