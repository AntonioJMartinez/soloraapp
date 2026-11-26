import { createSign } from "node:crypto"
import { readFileSync } from "node:fs"

const TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token"

function base64url(input) {
  return Buffer.from(input).toString("base64url")
}

function loadServiceAccount() {
  const inline = process.env.GSC_SERVICE_ACCOUNT_JSON
  if (inline) {
    // CI stores the whole key file in one secret.
    return JSON.parse(inline)
  }
  const path = process.env.GSC_SERVICE_ACCOUNT_FILE
  if (!path) {
    throw new Error(
      "Missing credentials. Set GSC_SERVICE_ACCOUNT_FILE to the path of your service account JSON key, " +
        "or GSC_SERVICE_ACCOUNT_JSON to its contents. See docs/seo-free-stack.md.",
    )
  }
  return JSON.parse(readFileSync(path, "utf8"))
}

/**
 * Exchanges a service account key for an access token using a signed JWT.
 * No googleapis dependency needed — this is the documented two-legged OAuth flow.
 */
export async function getAccessToken(scope = "https://www.googleapis.com/auth/webmasters.readonly") {
  const credentials = loadServiceAccount()
  if (!credentials.client_email || !credentials.private_key) {
    throw new Error("Service account JSON is missing client_email or private_key.")
  }

  const issuedAt = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))
  const claims = base64url(
    JSON.stringify({
      iss: credentials.client_email,
      scope,
      aud: TOKEN_ENDPOINT,
      iat: issuedAt,
      exp: issuedAt + 3600,
    }),
  )

  const signer = createSign("RSA-SHA256")
  signer.update(`${header}.${claims}`)
  const signature = signer.sign(credentials.private_key, "base64url")
  const assertion = `${header}.${claims}.${signature}`

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  })

  const payload = await response.json()
  if (!response.ok) {
    throw new Error(`Google token request failed (${response.status}): ${payload.error_description ?? payload.error}`)
  }
  return payload.access_token
}
