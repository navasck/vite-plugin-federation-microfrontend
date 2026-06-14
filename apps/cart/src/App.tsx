import { useState } from 'react';
import { Button, Card } from '@mfe/ui';
import { useToggle } from '@mfe/hooks';

const INITIAL_ITEMS = [
  { id: 1, name: 'Wireless Headphones', qty: 1, price: '$99' },
  { id: 2, name: 'USB-C Hub', qty: 2, price: '$49' },
];

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [showSummary, toggleSummary] = useToggle(true);

  const remove = (id: number) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <section style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>
        🛒 Cart
      </h2>

      <Button
        onClick={toggleSummary}
        style={{
          marginBottom: '1rem',
          background: '#0f172a',
          border: 'none',
          borderRadius: 8,
          padding: '0.6rem 1rem',
          color: '#fff',
          cursor: 'pointer',
        }}
      >
        {showSummary ? 'Hide' : 'Show'} summary
      </Button>

      {showSummary && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {items.length === 0 && (
            <p style={{ color: '#64748b' }}>Your cart is empty.</p>
          )}
          {items.map((item) => (
            <Card key={item.id}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <p style={{ fontWeight: 600 }}>{item.name}</p>
                  <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
                    Qty: {item.qty} &times; {item.price}
                  </p>
                </div>
                <Button
                  onClick={() => remove(item.id)}
                  style={{
                    background: '#ef4444',
                    border: 'none',
                    borderRadius: 6,
                    padding: '0.4rem 0.75rem',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                  }}
                >
                  Remove
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
