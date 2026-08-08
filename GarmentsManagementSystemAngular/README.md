# Garments Management System (Angular)

A modular Angular application for managing garment manufacturing workflows: orders, inventory, production, procurement, reports and more.

## Tech stack

- Framework: Angular
- Language: TypeScript
- Tooling: Angular CLI, Node.js, npm

## Key features

- Authentication & role-based redirects
- Bill of Materials (BOM) management
- Buyer & order management
- Inventory: GRN, stock, material issues, requisitions
- Production: cutting, sewing, finishing, packing plans
- Procurement: purchase orders and vendor management
- Reports and shipment tracking
- Shared layout components and security/permission services

## Project layout (important paths)

- `src/app/` — main application sources
- `src/app/components/features/` — feature modules (auth, bom, buyer, dashboard, fabric-record, inventory, order, procurement, production, reports, shipment, style, uom, user)
- `src/app/components/shared/` — shared layout components (header, footer, sidebar)
- `src/app/core/` — core utilities and security (`security/permission.service.ts`)
- `src/app/environments/` — environment configuration (`environment.ts`)
- `src/app/guards/` — route guards (e.g. `auth-guard.ts`)
- `src/app/interceptors/` — HTTP interceptors (e.g. `auth.interceptor.ts`)
- `src/app/utils/crypto.util.ts` — crypto helper utilities

## Prerequisites

- Node.js (recommended LTS)
- npm (or yarn)
- Angular CLI (optional, for local generation and direct `ng` commands)

## Install

Run from the project root:

```bash
npm install
```

## Development server

Start the dev server:

```bash
npm start
```

Open http://localhost:4200/ in your browser. The app reloads on file changes.

If you prefer the Angular CLI command directly:

```bash
ng serve
```

## Build

Create a production build:

```bash
npm run build
```

Artifacts will be generated in the `dist/` directory.

## Tests

Run unit tests:

```bash
npm test
```

End-to-end tests (if configured):

```bash
npm run e2e
```

## Configuration & environment

- Update environment-specific settings in `src/app/environments/environment.ts`.
- App routes are defined in `src/app/app.routes.ts` and the main app entry is `src/app/app.ts`.

## Notes for contributors

- Follow existing folder structure when adding new features.
- Use guards and interceptors for authenticated APIs.

## Next steps

- Verify API endpoints and environment variables for your backend.
- Add README sections for deployment and CI if needed.

---

If you'd like, I can also:

- add a section with available npm scripts from `package.json`,
- generate a short CONTRIBUTING guide, or
- run the dev server and report any runtime errors.


