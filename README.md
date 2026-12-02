# WebShop Admin Frontend (`ws-admin-frontend`)

Next.js 13 + TypeScript admin dashboard for managing Games, Items, Bundles, Virtual Currencies, Categories, Discounts, Transactions, and Users.

## Tech Stack
- **Framework**: Next.js 13 (Pages Router, `output: "standalone"`)
- **Language**: TypeScript (`.ts` / `.tsx`)
- **Data Fetching & Caching**: TanStack Query v5 (`@tanstack/react-query`)
- **Data Tables**: TanStack Table v8 (`@tanstack/react-table`) with search, sorting, and pagination
- **Styling**: SCSS (`styles/styles.scss`)

## Folder Structure
- `types/index.ts` — Centralized TypeScript interfaces and shared types (`GameRecord`, `ItemRecord`, `BundleRecord`, `CurrencyRecord`, `AttributeRecord`, `TransactionRecord`, `UserRecord`, `CrudField`, `UseCrudModuleOptions`, etc.)
- `hooks/` — Reusable React hooks (`useCrudModule.ts` for query, mutations, and modal state)
- `components/ui/` — Reusable UI primitives (`Button.tsx`, `FormInput.tsx`, `FormSelect.tsx`)
- `components/shared/` — Shared layout/table/modal templates (`CrudManagePage.tsx`, `TanStackDataTable.tsx`, `CrudActionModals.tsx`)
- `services/actions/` — API service functions backed by Axios + JWT access/refresh interceptors
- `pages/` — Admin routes (`games`, `items`, `bundles`, `currencies`, `categories`, `discounts`, `transactions`, `users`, `profile`, `login`, `dashboard`)

## Environment Variables
Copy `.env.example` to `.env.local` (or set via Docker):
- `NEXT_PUBLIC_API_GATEWAY_URL` (optional single gateway override)
- `NEXT_PUBLIC_AUTH_API_URL` (`http://localhost:8000`)
- `NEXT_PUBLIC_SETTINGS_API_URL` (`http://localhost:8001`)
- `NEXT_PUBLIC_GAMES_API_URL` (`http://localhost:8002`)
- `NEXT_PUBLIC_ATTRIBUTES_API_URL` (`http://localhost:8003`)
- `NEXT_PUBLIC_ITEMS_API_URL` (`http://localhost:8004`)
- `NEXT_PUBLIC_BUNDLES_API_URL` (`http://localhost:8005`)
- `NEXT_PUBLIC_CURRENCY_API_URL` (`http://localhost:8006`)
- `NEXT_PUBLIC_TRANSACTIONS_API_URL` (`http://localhost:8007`)
- `NEXT_PUBLIC_USERS_API_URL` (`http://localhost:8008`)

## Local Development & Scripts
```bash
npm install
npm run dev       # Start dev server on http://localhost:3000
npm run build     # Build production standalone bundle
npm run start     # Start production server
npm run lint      # Run ESLint
npx tsc --noEmit  # Run TypeScript type check
```

## Docker
### Development (with Hot Reload)
```bash
docker compose -f docker-compose.dev.yml up -d --build --renew-anon-volumes
```

### Production (Standalone Build)
```bash
docker compose up -d --build
```

## Git Hooks (Conventional Commits)
Commit messages are validated by `.githooks/commit-msg` (`core.hooksPath=.githooks`, configured automatically via `npm run prepare`):
- Allowed prefixes: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`
- Example: `feat(games): add game CRUD table`
