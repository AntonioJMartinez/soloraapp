#!/usr/bin/env node
/**
 * Pulls Search Console performance data into seo-data/gsc/ as CSV + JSON snapshots.
 *
 * This is the free replacement for paid rank tracking: it is measured data for
 * solora.app rather than a third party's estimate.
 *
 * Usage:
 *   pnpm run seo:gsc              # last 28 days, ending 3 days ago
 *   pnpm run seo:gsc -- --days 90
 */
import { loadEnv, requireEnv, optionalEnv } from "./lib/env.mjs"
import { getAccessToken } from "./lib/google-auth.mjs"
import { daysAgo, isoDate, writeCsv, writeJson } from "./lib/output.mjs"

loadEnv()

const ROW_LIMIT = 25000

function parseArgs(argv) {
  const args = { days: 28, lag: 3 }
  for (let index = 0; index < argv.length; index += 1) {
    const flag = argv[index]
    if (flag === "--days") args.days = Number(argv[index + 1])
    if (flag === "--lag") args.lag = Number(argv[index + 1])
  }
  if (!Number.isFinite(args.days) || args.days < 1) throw new Error("--days must be a positive number")
  if (!Number.isFinite(args.lag) || args.lag < 0) throw new Error("--lag must be zero or more")
  return args
}

async function querySearchAnalytics({ token, property, body }) {
  const endpoint = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`
  const rows = []
  let startRow = 0

  while (true) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ ...body, rowLimit: ROW_LIMIT, startRow }),
    })

    const payload = await response.json()
    if (!response.ok) {
      const message = payload.error?.message ?? response.statusText
      throw new Error(`Search Console API failed (${response.status}): ${message}`)
    }

    const page = payload.rows ?? []
    rows.push(...page)
    if (page.length < ROW_LIMIT) break
    startRow += page.length
  }

  return rows
}

function shapeRows(rows, dimensionNames) {
  return rows.map((row) => {
    const shaped = {}
    dimensionNames.forEach((name, index) => {
      shaped[name] = row.keys?.[index] ?? ""
    })
    shaped.clicks = row.clicks ?? 0
    shaped.impressions = row.impressions ?? 0
    shaped.ctr = Number(((row.ctr ?? 0) * 100).toFixed(2))
    shaped.position = Number((row.position ?? 0).toFixed(1))
    return shaped
  })
}

function totals(rows) {
  const clicks = rows.reduce((sum, row) => sum + row.clicks, 0)
  const impressions = rows.reduce((sum, row) => sum + row.impressions, 0)
  const weightedPosition = rows.reduce((sum, row) => sum + row.position * row.impressions, 0)
  return {
    clicks,
    impressions,
    ctr: impressions ? Number(((clicks / impressions) * 100).toFixed(2)) : 0,
    averagePosition: impressions ? Number((weightedPosition / impressions).toFixed(1)) : 0,
  }
}

async function main() {
  const { days, lag } = parseArgs(process.argv.slice(2))
  const property = requireEnv(
    "GSC_PROPERTY",
    'Set it to your Search Console property, e.g. "sc-domain:solora.app" for a domain property.',
  )
  const searchType = optionalEnv("GSC_SEARCH_TYPE", "web")

  const endDate = isoDate(daysAgo(lag))
  const startDate = isoDate(daysAgo(lag + days - 1))
  const token = await getAccessToken()

  console.log(`Search Console: ${property}  ${startDate} → ${endDate}  (${searchType})`)

  const base = { startDate, endDate, type: searchType, dataState: "final" }

  const [queryRows, pageRows, dateRows] = await Promise.all([
    querySearchAnalytics({ token, property, body: { ...base, dimensions: ["query"] } }),
    querySearchAnalytics({ token, property, body: { ...base, dimensions: ["page"] } }),
    querySearchAnalytics({ token, property, body: { ...base, dimensions: ["date"] } }),
  ])

  const queries = shapeRows(queryRows, ["query"]).sort((a, b) => b.impressions - a.impressions)
  const pages = shapeRows(pageRows, ["page"]).sort((a, b) => b.impressions - a.impressions)
  const dates = shapeRows(dateRows, ["date"]).sort((a, b) => a.date.localeCompare(b.date))

  const stamp = `${endDate}-${days}d`
  const metrics = ["clicks", "impressions", "ctr", "position"]

  const written = [
    writeCsv(`gsc/${stamp}-queries.csv`, ["query", ...metrics], queries),
    writeCsv(`gsc/${stamp}-pages.csv`, ["page", ...metrics], pages),
    writeCsv(`gsc/${stamp}-daily.csv`, ["date", ...metrics], dates),
    writeJson("gsc/latest.json", {
      property,
      searchType,
      startDate,
      endDate,
      days,
      fetchedAt: new Date().toISOString(),
      totals: totals(queries),
      queryCount: queries.length,
      pageCount: pages.length,
      topQueries: queries.slice(0, 50),
      topPages: pages.slice(0, 50),
    }),
  ]

  const summary = totals(queries)
  console.log(
    `  ${summary.clicks} clicks, ${summary.impressions} impressions, ` +
      `${summary.ctr}% CTR, avg position ${summary.averagePosition}`,
  )
  console.log(`  ${queries.length} queries, ${pages.length} pages`)
  for (const path of written) console.log(`  wrote ${path}`)
}

main().catch((error) => {
  console.error(`\n${error.message}\n`)
  process.exitCode = 1
})
