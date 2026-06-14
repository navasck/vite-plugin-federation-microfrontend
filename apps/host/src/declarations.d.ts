/// <reference types="vite/client" />

// ─── Module Federation remotes ───────────────────────────────────────────────
// These modules are resolved at runtime by @originjs/vite-plugin-federation.
// Declaring them here keeps TypeScript happy and gives us default-export types.

declare module 'products/App' {
  import type { ComponentType } from 'react';
  const App: ComponentType;
  export default App;
}

declare module 'cart/App' {
  import type { ComponentType } from 'react';
  const App: ComponentType;
  export default App;
}

declare module 'auth/App' {
  import type { ComponentType } from 'react';
  const App: ComponentType;
  export default App;
}
