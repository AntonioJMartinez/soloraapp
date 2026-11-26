#!/usr/bin/env node
/**
 * Pulls Bing Webmaster Tools data into seo-data/bing/ as CSV + JSON snapshots.
 *
 * Bing's API is free with no metering, and unlike Search Console it exposes
 * backlink detail and keyword volume, which is why it is worth having alongside GSC.
 *
 * Usage:
 *   pnpm run seo:bing                        # query stats, traffic, link counts
 *   pnpm run seo:bing -- --keyword "golden hour app"
 *   pnpm run seo:bing -- --sites             # list verified properties
 */
import { loadEnv, requireEnv, optionalEnv } from "./lib/env.mjs"
import { isoDate, writeCsv, writeJson } from "./lib/output.mjs"

loadEnv()

const BASE_URL = "https://ssl.bing.com/webmaster/api.svc/json"

function parseArgs(argv) {
  const args = { keyword: null, sites: false }
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === "--keyword") args.keyword = argv[index + 1]
    if (argv[index] === "--sites") args.sites = true
  }
  return args
}

async function callBing(method, params = {}) {
  const apiKey = requireEnv(
    "BING_WEBMASTER_API_KEY",
    "Generate one at bing.com/webmasters → Settings → API Access → API Key. See docs/seo-free-stack.md.",
  )
  const url = new URL(`${BASE_URL}/${method}`)
  url.searchParams.set("apikey", apiKey)
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value))
  }

  const response = await fetch(url, { headers: { accept: "application/json" } })
  const text = await response.text()

  if (!response.ok) {
    throw new Error(`Bing ${method} failed (${response.status}): ${text.slice(0, 400)}`)
  }

  let payload
  try {
    payload = JSON.parse(text)
  } catch {
    throw new Error(`Bing ${method} returned a non-JSON response: ${text.slice(0, 200)}`)
  }

  if (payload.ErrorCode || payload.Message) {
    throw new Error(`Bing ${method} error: ${payload.Message ?? payload.ErrorCode}`)
  }
  // Bing wraps every successful result in a "d" node.
  return payload.d
}

/** Bing serialises dates as /Date(1762819200000)/ */
function parseBingDate(value) {
  if (typeof value !== "string") return null
  const match = value.match(/\/Date\((-?\d+)\)\//)
  return match ? isoDate(new Date(Number(match[1]))) : value
}

async function reportSites() {
  const sites = (await callBing("GetUserSites")) ?? []
  console.log(`Verified Bing properties (${sites.length}):`)
  for (const site of sites) {
    console.log(`  ${site.Url}${site.IsVerified === false ? "  (unverified)" : ""}`)
  }
  return sites
}

async function reportQueryStats(siteUrl) {
  const rows = (await callBing("GetQueryStats", { siteUrl })) ?? []
  const queries = rows
    .map((row) => ({
      query: row.Query ?? "",
      clicks: row.Clicks ?? 0,
      impressions: row.Impressions ?? 0,
      ctr: row.Impressions ? Number((((row.Clicks ?? 0) / row.Impressions) * 100).toFixed(2)) : 0,
      avgClickPosition: row.AvgClickPosition ?? "",
      avgImpressionPosition: row.AvgImpressionPosition ?? "",
    }))
    .sort((a, b) => b.impressions - a.impressions)

  console.log(`  ${queries.length} queries`)
  return queries
}

async function reportTraffic(siteUrl) {
  const rows = (await callBing("GetRankAndTrafficStats", { siteUrl })) ?? []
  const daily = rows
    .map((row) => ({
      date: parseBingDate(row.Date),
      clicks: row.Clicks ?? 0,
      impressions: row.Impressions ?? 0,
    }))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))

  console.log(`  ${daily.length} days of traffic`)
  return daily
}

async function reportLinkCounts(siteUrl) {
  const rows = (await callBing("GetLinkCounts", { siteUrl, page: 0 })) ?? []
  const links = rows
    .map((row) => ({
      url: row.Url ?? "",
      inboundLinks: row.Count ?? 0,
    }))
    .sort((a, b) => b.inboundLinks - a.inboundLinks)

  console.log(`  ${links.length} linked pages`)
  return links
}

async function reportKeyword(keyword) {
  const country = optionalEnv("BING_KEYWORD_COUNTRY", "us")
  const language = optionalEnv("BING_KEYWORD_LANGUAGE", "en-US")
  const end = new Date()
  const start = new Date()
  start.setUTCMonth(start.getUTCMonth() - 6)

  const params = {
    q: keyword,
    country,
    language,
    startDate: isoDate(start),
    endDate: isoDate(end),
  }

  const [stats, related] = await Promise.all([
    callBing("GetKeywordStats", params).catch((error) => ({ error: error.message })),
    callBing("GetRelatedKeywords", params).catch((error) => ({ error: error.message })),
  ])

  const result = { keyword, country, language, stats, related, fetchedAt: new Date().toISOString() }
  const slug = keyword.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  console.log(`  wrote ${writeJson(`bing/keywords/${slug}.json`, result)}`)
  return result
}

async function main() {
  const args = parseArgs(process.argv.slice(2))

  if (args.sites) {
    await reportSites()
    return
  }

  if (args.keyword) {
    console.log(`Bing keyword research: "${args.keyword}"`)
    await reportKeyword(args.keyword)
    return
  }

  const siteUrl = requireEnv(
    "BING_SITE_URL",
    'Set it to the property exactly as Bing lists it, e.g. "https://www.solora.app/". Run with --sites to see yours.',
  )
  console.log(`Bing Webmaster Tools: ${siteUrl}`)

  const stamp = isoDate(new Date())
  const [queries, daily, links] = await Promise.all([
    reportQueryStats(siteUrl),
    reportTraffic(siteUrl),
    reportLinkCounts(siteUrl),
  ])

  const written = [
    writeCsv(`bing/${stamp}-queries.csv`, ["query", "clicks", "impressions", "ctr", "avgClickPosition", "avgImpressionPosition"], queries),
    writeCsv(`bing/${stamp}-daily.csv`, ["date", "clicks", "impressions"], daily),
    writeCsv(`bing/${stamp}-link-counts.csv`, ["url", "inboundLinks"], links),
    writeJson("bing/latest.json", {
      siteUrl,
      fetchedAt: new Date().toISOString(),
      totals: {
        clicks: queries.reduce((sum, row) => sum + row.clicks, 0),
        impressions: queries.reduce((sum, row) => sum + row.impressions, 0),
        inboundLinks: links.reduce((sum, row) => sum + row.inboundLinks, 0),
      },
      topQueries: queries.slice(0, 50),
      topLinkedPages: links.slice(0, 50),
    }),
  ]

  for (const path of written) console.log(`  wrote ${path}`)
}

main().catch((error) => {
  console.error(`\n${error.message}\n`)
  process.exitCode = 1
})
