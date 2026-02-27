# Performance Report

## Scope
- Endpoint: https://reqres.in/api/users?page=1
- Tool: k6
- Target scenario: 100 concurrent users, 1 request per second per user
- Test duration: 2 minutes

## Script
- Test file: `reqres-user-load.js`
- API key is not stored in code.
- The script reads it from environment variable: `REQRES_API_KEY`.
- You can generate your API key at: https://reqres.in/api-keys

## How to run
1. Open terminal in the `k6` folder.
2. Set API key:

CMD:
set REQRES_API_KEY=YOUR_API_KEY

3. Run:

k6 run --summary-trend-stats="avg,min,med,max,p(50),p(95),p(99)" --summary-export results\reqres-summary.json reqres-user-load.js

## Metrics to check
- Response time: `http_req_duration` (P50, P95, P99)
- Error rate: `http_req_failed`
- Throughput: `http_reqs`
- Functional check: `status is 200`

## Results summary
- Response times were good (low latency percentiles).
- Error rate was high, so many requests did not return HTTP 200.
- The main reason was API rate limiting (`429 Too Many Requests`).

## Extra validation (1-user check)
- I also validated the endpoint with a 1-user run.
- Even at low load, some requests still returned `429`.
- This confirms that failures are caused by service limits in the test environment, not only by high concurrency.

## Potential optimization suggestions
- Add client-side rate limiting (throttling), so we do not send more requests than the API limit allows.
- Run staged load tests (10 → 25 → 50 → 100 users) to find the safe capacity before errors start.
