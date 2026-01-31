import type { HivePost } from '@/types/hive'

function parsePayoutValue(value?: string): number {
  if (!value) return 0
  const numeric = parseFloat(value.replace(/[^0-9.]/g, ''))
  return Number.isNaN(numeric) ? 0 : numeric
}

export function calculatePayout(snap: HivePost): number {
  const pending = parsePayoutValue(snap.pending_payout_value)
  const total = parsePayoutValue(snap.total_payout_value)
  const curator = parsePayoutValue(snap.curator_payout_value)
  return pending + total + curator
}

export function formatPayout(snap: HivePost): string {
  return `$${calculatePayout(snap).toFixed(2)}`
}
