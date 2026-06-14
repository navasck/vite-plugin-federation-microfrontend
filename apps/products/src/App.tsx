import { Button, Card } from '@mfe/ui';
import { formatPrice } from '@mfe/utils';

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 9900 },
  { id: 2, name: 'Mechanical Keyboard', price: 14900 },
  { id: 3, name: 'USB-C Hub', price: 4900 },
  { id: 4, name: '4K Monitor', price: 39900 },
];

export default function App() {
  return (
    <section style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>
        🛍 Products
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        {PRODUCTS.map((p) => (
          <Card key={p.id}>
            <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{p.name}</p>
            <p style={{ color: '#64748b', marginBottom: '1rem' }}>
              {formatPrice(p.price)}
            </p>
            <Button>Add to cart</Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
