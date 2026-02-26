import dotenv from 'dotenv'

dotenv.config()

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

export const ENV = {
  BASE_URL: requireEnv('BASE_URL'),
  STANDARD_USER: requireEnv('STANDARD_USER'),
  LOCKED_USER: requireEnv('LOCKED_USER'),
  PASSWORD: requireEnv('PASSWORD'),
}
