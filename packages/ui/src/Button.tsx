import type { ButtonHTMLAttributes } from 'react';

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      style={{
        border: 'none',
        borderRadius: 8,
        padding: '0.85rem 1.25rem',
        background: '#2563eb',
        color: '#fff',
        cursor: 'pointer'
      }}
    />
  );
}
