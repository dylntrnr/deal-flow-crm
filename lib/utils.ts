import { clsx, type ClassValue } from "clsx"
import { format, formatDistanceToNowStrict } from "date-fns"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(value?: Date | string | null) {
  if (!value) return "—"
  const date = typeof value === "string" ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return "—"
  return format(date, "MMM d, yyyy")
}

export function daysSince(value?: Date | string | null) {
  if (!value) return null
  const date = typeof value === "string" ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return null
  const diff = formatDistanceToNowStrict(date, { unit: "day" })
  return diff
}

export function scoreTone(score?: number | null) {
  if (score === null || score === undefined) return "bg-gray-500/20 text-gray-200"
  if (score < 40) return "bg-red-500/20 text-red-200"
  if (score < 70) return "bg-amber-500/20 text-amber-200"
  return "bg-emerald-500/20 text-emerald-200"
}

export function parseRaiseAmount(value?: string | null) {
  if (!value) return 0
  const normalized = value.replace(/[$,]/g, "").trim().toLowerCase()
  const multiplier = normalized.includes("b") ? 1_000_000_000 : normalized.includes("m") ? 1_000_000 : normalized.includes("k") ? 1_000 : 1
  const number = parseFloat(normalized.replace(/[a-z]/g, ""))
  if (Number.isNaN(number)) return 0
  return number * multiplier
}
