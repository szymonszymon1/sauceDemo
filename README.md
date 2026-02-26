# sauceDemo

Playwright + TypeScript test automation for Sauce Demo.

## How to run tests locally

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers (first run only):

```bash
npx playwright install
```

3. Copy `.env.example` to `.env` in the project root:

```bash
copy .env.example .env
```

4. Run tests:

```bash
npm test
```

### Useful CLI commands

- Run all tests: `npm test`
- Run smoke tests: `npm run test:smoke`
- Run regression tests: `npm run test:regression`
- Run headed mode: `npm run test:headed`
- Open HTML report: `npm run report`

## Design decisions

- **Page Object Model**: UI interactions are encapsulated in page classes to keep tests readable and reusable.
- **Fixture-based setup**: common setup (like login) is prepared once in fixtures, so tests stay short and focused on what they check.
- **Resilient auth state**: when auth state is missing or stale, it is recreated automatically to reduce flaky failures.
- **Tag-based execution**: tests use tags like `@smoke` and `@regression` for targeted local and CI runs.