import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

export const dataDirectory = "seo-data"

export function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

export function daysAgo(days) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() - days)
  return date
}

function escapeCsvCell(value) {
  const text = value === null || value === undefined ? "" : String(value)
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

export function toCsv(columns, rows) {
  const lines = [columns.join(",")]
  for (const row of rows) {
    lines.push(columns.map((column) => escapeCsvCell(row[column])).join(","))
  }
  return `${lines.join("\n")}\n`
}

export function writeOutput(relativePath, contents) {
  const target = join(dataDirectory, relativePath)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, contents)
  return target
}

export function writeCsv(relativePath, columns, rows) {
  return writeOutput(relativePath, toCsv(columns, rows))
}

export function writeJson(relativePath, value) {
  return writeOutput(relativePath, `${JSON.stringify(value, null, 2)}\n`)
}
