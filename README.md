# Playwright API Testing Framework (Petstore)

This repository is a small **framework-style** Playwright API test project built around the Swagger Petstore demo API.

## What changed (framework improvements)

- **Config layer**: `src/config/env.ts` centralizes environment variables.
- **Client factory**: `src/clients/petstore.client.ts` creates an `APIRequestContext` with headers/base URL.
- **Fixture layer**: `src/fixtures/api.fixture.ts` injects the API client and service objects into tests.
- **Service layer**: `src/services/*` groups endpoint calls and keeps tests clean.
- **Utilities**: `src/utils/http.ts` provides tiny helpers for common response assertions/JSON parsing.
- **Cleaner repo**: removed `node_modules`, `playwright-report`, and `test-results` from versioned code.

## Prerequisites

- Node.js LTS

## Setup

```bash
npm ci
```

## Environment variables (optional)

Create a `.env` file (or set env vars in your CI):

- `BASE_URL` (default: `https://petstore.swagger.io`)
- `API_KEY` (default: `special-key`)

Example:

```bash
BASE_URL=https://petstore.swagger.io
API_KEY=special-key
```

## Run tests

```bash
npm test
```

Run only user tests:

```bash
npm run test:users
```

## Reports

- HTML report: `playwright-report/`
- JUnit: `test-results/junit.xml`
