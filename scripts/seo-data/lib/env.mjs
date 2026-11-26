import { existsSync } from "node:fs"

/**
 * Loads .env.local then .env from the repo root, without adding a dependency.
 * Values already present in the real environment (e.g. CI secrets) always win.
 */
export function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    if (!existsSync(file)) continue
    try {
      process.loadEnvFile(file)
    } catch (error) {
      if (error?.code !== "ERR_INVALID_ARG_VALUE") throw error
    }
  }
}

export function requireEnv(name, hint) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing ${name}. ${hint}`)
  }
  return value
}

export function optionalEnv(name, fallback) {
  return process.env[name] || fallback
}
