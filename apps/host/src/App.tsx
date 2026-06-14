import { Component, lazy, Suspense, useState } from 'react';
import type { ReactNode } from 'react';
import { pageTitle } from '@mfe/configs';

const ProductsApp = lazy(() => import('products/App'));
const CartApp     = lazy(() => import('cart/App'));
const AuthApp     = lazy(() => import('auth/App'));

type Tab = 'products' | 'cart' | 'auth';

const NAV: { id: Tab; label: string; port: number }[] = [
  { id: 'products', label: '🛍 Products', port: 4171 },
  { id: 'cart',     label: '🛒 Cart',     port: 4172 },
  { id: 'auth',     label: '🔐 Auth',     port: 4173 },
];

function Loader() {
  return (
    <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
      Loading micro-frontend…
    </div>
  );
}

class RemoteErrorBoundary extends Component<
  { name: string; port: number; children: ReactNode },
  { error: Error | null }
> {
  state = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  retry = () => this.setState({ error: null });

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            padding: '2rem',
            margin: '1rem',
            border: '1px solid #fca5a5',
            borderRadius: 8,
            background: '#fef2f2',
            color: '#991b1b',
          }}
        >
          <strong>
            Could not load <em>{this.props.name}</em> (port {this.props.port})
          </strong>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#b91c1c' }}>
            The remote is not reachable. Start all apps from the project root:
          </p>
          <pre
            style={{
              margin: '0.5rem 0',
              padding: '0.5rem 0.75rem',
              background: '#fee2e2',
              borderRadius: 6,
              fontSize: '0.85rem',
              color: '#7f1d1d',
            }}
          >
            npm run preview
          </pre>
          <button
            onClick={this.retry}
            style={{
              marginTop: '0.75rem',
              padding: '0.4rem 0.9rem',
              background: '#991b1b',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Retry
          </button>
          <details style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#7f1d1d' }}>
            <summary style={{ cursor: 'pointer' }}>Error details</summary>
            <pre style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap' }}>
              {(this.state.error as Error).message}
            </pre>
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [tab, setTab] = useState<Tab>('products');
  const activeNav = NAV.find((n) => n.id === tab)!;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          background: '#0f172a',
          color: '#f8fafc',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
        }}
      >
        <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>
          {pageTitle('Shell')}
        </span>

        <nav style={{ display: 'flex', gap: '0.5rem' }}>
          {NAV.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                background: tab === id ? '#2563eb' : 'transparent',
                color: '#f8fafc',
                border: '1px solid',
                borderColor: tab === id ? '#2563eb' : '#334155',
                borderRadius: 8,
                padding: '0.4rem 0.9rem',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: tab === id ? 600 : 400,
                transition: 'all 0.15s',
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* key=tab unmounts the boundary on tab switch, resetting any prior error state */}
      <main style={{ flex: 1, padding: '1rem' }}>
        <RemoteErrorBoundary key={tab} name={activeNav.label} port={activeNav.port}>
          <Suspense fallback={<Loader />}>
            {tab === 'products' && <ProductsApp />}
            {tab === 'cart'     && <CartApp />}
            {tab === 'auth'     && <AuthApp />}
          </Suspense>
        </RemoteErrorBoundary>
      </main>

      <footer
        style={{
          textAlign: 'center',
          padding: '1rem',
          color: '#94a3b8',
          fontSize: '0.75rem',
          borderTop: '1px solid #e2e8f0',
        }}
      >
        Micro Frontends Monorepo — vite-plugin-federation
      </footer>
    </div>
  );
}
