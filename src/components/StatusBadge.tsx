import React from 'react'

const TIERS = {
  LIVE: { label: 'LIVE', cls: 'badge-live' },
  IN_PROGRESS: { label: 'IN PROGRESS', cls: 'badge-progress' },
  INTERFACE_COMPATIBLE: { label: 'INTERFACE-COMPATIBLE', cls: 'badge-compat' },
  PLANNED: { label: 'PLANNED', cls: 'badge-planned' },
} as const

export type Tier = keyof typeof TIERS

export function StatusBadge({ tier }: { tier: Tier }) {
  const t = TIERS[tier]
  return <span className={`badge-tier ${t.cls}`}>{t.label}</span>
}
