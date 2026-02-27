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

## Performance tests

- The `k6` folder contains performance test assets:
	- k6 test script(s)
	- performance test results (`k6/results`)
	- performance report document

## Reflection

### 1) Playwright in CI/CD

- I run tests on every pull request (smoke suite) and after merge to `main` (full regression).
- I run tests in parallel to reduce total pipeline time.

### 2) Failure/regression notifications (Slack/Teams)

- After a failed pipeline, I send an automatic alert to the team channel.
- The message includes build number, branch, and a link to the test report.

### 3) E2E quality dashboard metrics

- Pass rate (% of passed tests)
- Flaky rate (% of unstable tests)
- Execution time trend

### 4) What to automate, what not to automate

- Automate: critical flows, regression scenarios, and frequently repeated scenarios.
- Do not automate (or automate lightly): one-time checks, highly unstable UI parts, and low-value edge cases.
- Rule: if a test brings high value and runs often, I automate it.

### 5) Performance vs Functional testing

- Functional testing: checks if the feature works correctly (status, validations, expected business result),
- Performance testing: checks behavior under load (response time, throughput, error rate, stability).