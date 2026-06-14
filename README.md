# Micro Frontend Monorepo

A React + Vite monorepo with Vite Federation and shared workspace packages.

## Structure

- `apps/host` - shell host application
- `apps/products` - remote product catalog
- `apps/cart` - remote cart microfrontend
- `apps/auth` - remote auth microfrontend
- `packages/ui` - shared UI components
- `packages/hooks` - shared React hooks
- `packages/utils` - shared utilities
- `packages/configs` - shared runtime config helpers

---

## 📁 Apps & Ports

| App | Port | Purpose |
|-----|------|---------|
| `apps/host` | **4170** | Shell / container app |
| `apps/products` | **4171** | Products micro-frontend |
| `apps/cart` | **4172** | Cart micro-frontend |
| `apps/auth` | **4173** | Auth micro-frontend |

---

## ▶️ Where to Run Commands

**Always run from the root directory** (`micro-frontend/`) — Turborepo handles orchestrating all apps from there.

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run all apps in dev mode (recommended)

```bash
npm run dev
```

This starts **all 4 apps in parallel** using Turborepo. Each opens on its own port.

### 3. Open your browser

Start by opening the **Host** — it's the shell that loads all other micro-frontends:

| App | URL |
|-----|-----|
| Host (main entry) | http://localhost:4170 |
| Products remote | http://localhost:4171 |
| Cart remote | http://localhost:4172 |
| Auth remote | http://localhost:4173 |

---

## 🔧 Run a Single App

You can also run individual apps independently:

```bash
# Host app only
cd apps/host
npm run dev

# Products app only
cd apps/products
npm run dev

# Cart app only
cd apps/cart
npm run dev

# Auth app only
cd apps/auth
npm run dev
```

---

## 📦 Build

Build all apps (from root):

```bash
npm run build
```

> ⚠️ For Module Federation, remotes must be **built before the host** can consume them. Turborepo handles this order automatically.

---

## 👁️ Preview Production Build

```bash
npm run preview
```

Builds all apps first, then serves them for previewing production output.

---

## 🛠️ Other Commands

```bash
# Type checking
npm run typecheck

# Linting
npm run lint
```

---

## 🧰 Tech Stack

- **[Turborepo](https://turbo.build/)** — Monorepo build orchestration
- **[Vite](https://vitejs.dev/)** — Fast dev server & bundler
- **[@originjs/vite-plugin-federation](https://github.com/originjs/vite-plugin-federation)** — Module Federation for micro-frontends
- **[React 18](https://react.dev/)** — UI library
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety
- **[npm Workspaces](https://docs.npmjs.com/cli/v7/using-npm/workspaces)** — Shared packages management
