import type { PropsWithChildren } from 'react';

export function Card({ children }: PropsWithChildren) {
  return (
    <div
      style={{
        borderRadius: 16,
        padding: '1.5rem',
        background: '#fff',
        boxShadow: '0 18px 50px rgba(15, 23, 42, 0.08)',
        border: '1px solid #e2e8f0'
      }}
    >
      {children}
    </div>
  );
}
