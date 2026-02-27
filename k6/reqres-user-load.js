import http from 'k6/http'
import { check, fail, sleep } from 'k6'

const VUS = 100
const DURATION = '2m'
const SLEEP_SECONDS = 1
const API_KEY = __ENV.REQRES_API_KEY
const BASE_URL = 'https://reqres.in/api/users?page=1'

if (!API_KEY) {
  fail('Missing REQRES_API_KEY. Set it in terminal before running k6.')
}

export const options = {
  vus: VUS,
  duration: DURATION,
}

export default function () {
  const response = http.get(BASE_URL, {
    headers: {
      'x-api-key': API_KEY,
      Accept: 'application/json',
    },
  })

  check(response, {
    'status is 200': (res) => res.status === 200,
  })

  sleep(SLEEP_SECONDS)
}
