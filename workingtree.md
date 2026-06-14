# Project Architecture — Micro Frontend Monorepo

## Overview

This project is a **micro-frontend monorepo** — multiple independent React applications that are developed separately but run together as a single UI in the browser. The shell (host) app loads each micro-frontend at runtime using **Module Federation**, without needing to know their internal implementation.

---

## Working Tree

```
micro-frontend/                        ← monorepo root
│
├── apps/                              ← deployable applications
│   ├── host/          (port 4170)     ← shell — loads all micro-frontends
│   ├── products/      (port 4171)     ← remote — product catalog UI
│   ├── cart/          (port 4172)     ← remote — shopping cart UI
│   └── auth/          (port 4173)     ← remote — login form UI
│
├── packages/                          ← shared internal libraries
│   ├── ui/                            ← shared React components (Button, Card)
│   ├── hooks/                         ← shared React hooks (useToggle)
│   ├── utils/                         ← shared utilities (formatPrice)
│   └── configs/                       ← shared runtime config (pageTitle, appName)
│
├── package.json                       ← root — npm workspaces + turbo scripts
├── turbo.json                         ← Turborepo pipeline config
├── tsconfig.base.json                 ← shared TypeScript config (extended by all apps)
└── .gitignore
```

---

## How the Apps Relate

```
Browser
  │
  └── host (4170)          ← only app the user opens
        │
        ├── loads → products/App  via Module Federation from port 4171
        ├── loads → cart/App      via Module Federation from port 4172
        └── loads → auth/App      via Module Federation from port 4173
```

The host renders a tab bar. When you switch tabs, it dynamically loads the matching micro-frontend's compiled bundle from its own server. The remotes never directly talk to each other.

---

## Apps

### host — Shell (`apps/host/`)

The container application. It owns the page layout: top navigation bar, tab switching, and footer. Each tab renders one remote micro-frontend inside a `<Suspense>` boundary.

**Key files:**
```
apps/host/
├── src/
│   ├── main.tsx          ← React root mount
│   ├── App.tsx           ← tab bar + lazy remote imports + error boundary
│   └── declarations.d.ts ← TypeScript types for federation module imports
├── vite.config.ts        ← declares remotes (products, cart, auth) + their ports
└── index.html
```

**How federation is configured (`vite.config.ts`):**
```ts
federation({
  name: 'host',
  remotes: {
    products: 'http://localhost:4171/assets/remoteEntry.js',
    cart:     'http://localhost:4172/assets/remoteEntry.js',
    auth:     'http://localhost:4173/assets/remoteEntry.js',
  },
  shared: ['react', 'react-dom']   // ← shared so each remote reuses the same React instance
})
```

---

### products — Remote (`apps/products/`)

Displays a product grid using `@mfe/ui` components and `@mfe/utils` for price formatting.

**Exposes:** `./App` → `src/App.tsx`

```
apps/products/
├── src/
│   └── App.tsx     ← product card grid
└── vite.config.ts  ← exposes ./App, serves on port 4171
```

---

### cart — Remote (`apps/cart/`)

Displays a list of cart items with quantity and remove functionality. Uses `@mfe/hooks` for the show/hide toggle.

**Exposes:** `./App` → `src/App.tsx`

```
apps/cart/
├── src/
│   └── App.tsx     ← cart item list with remove button
└── vite.config.ts  ← exposes ./App, serves on port 4172
```

---

### auth — Remote (`apps/auth/`)

Renders a login form with email and password fields.

**Exposes:** `./App` → `src/App.tsx`

```
apps/auth/
├── src/
│   └── App.tsx     ← login form
└── vite.config.ts  ← exposes ./App, serves on port 4173
```

---

## Shared Packages

All packages are referenced via npm workspace symlinks and TypeScript path aliases — no publishing or versioning needed.

| Package | Export | Used by |
|---|---|---|
| `@mfe/ui` | `Button`, `Card` | products, cart, auth |
| `@mfe/hooks` | `useToggle` | cart |
| `@mfe/utils` | `formatPrice` | products |
| `@mfe/configs` | `pageTitle`, `appName` | host, auth |

**Package structure (all follow the same pattern):**
```
packages/ui/
├── src/
│   ├── Button.tsx    ← component
│   ├── Card.tsx      ← component
│   └── index.ts      ← barrel export
└── package.json      ← "main": "src/index.ts" (Vite resolves TS directly)
```

TypeScript path aliases (in `tsconfig.base.json`) map the package names to source:
```json
"paths": {
  "@mfe/ui":      ["./packages/ui/src"],
  "@mfe/hooks":   ["./packages/hooks/src"],
  "@mfe/utils":   ["./packages/utils/src"],
  "@mfe/configs": ["./packages/configs/src"]
}
```

---

## Build & Runtime Pipeline

```
npm run preview
      │
      └── Turborepo
            │
            ├── build (all 4 apps in parallel)
            │     ├── tsc  → type-check only (noEmit: true)
            │     └── vite build → outputs to apps/*/dist/
            │           └── remoteEntry.js → generated in dist/assets/
            │
            └── preview (all 4 apps in parallel, after build)
                  ├── vite preview → serves apps/host/dist/     on :4170
                  ├── vite preview → serves apps/products/dist/ on :4171
                  ├── vite preview → serves apps/cart/dist/     on :4172
                  └── vite preview → serves apps/auth/dist/     on :4173
```

> `npm run dev` does **not** work — Module Federation requires built `remoteEntry.js` files, which only exist after `vite build`.

---

## Module Federation — How It Works

1. Each remote app is built with `vite-plugin-federation`, which generates a `remoteEntry.js` manifest in `dist/assets/`.
2. The host app's bundle contains references to each remote's `remoteEntry.js` URL.
3. When the user clicks a tab, the host dynamically fetches the remote's `remoteEntry.js`, which tells the browser what chunks to load.
4. React + ReactDOM are declared as `shared` — so all apps share the **same instance** of React at runtime, preventing the "multiple React instances" problem.

---

## Tech Stack

| Tool | Role |
|---|---|
| React 18 | UI framework |
| TypeScript 5.6 | Type safety |
| Vite 5 | Dev server & bundler |
| `@originjs/vite-plugin-federation` | Module Federation implementation |
| Turborepo | Monorepo task orchestration (build, preview in parallel) |
| npm Workspaces | Shared package linking |
