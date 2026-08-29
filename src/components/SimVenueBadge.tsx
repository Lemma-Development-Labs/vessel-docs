import React from 'react'

/**
 * Renders wherever the hedge venue is referenced while the deployed contracts
 * hedge against SimVenue. Removed only when a real venue position exists.
 */
export function SimVenueBadge() {
  return (
    <span
      className="chip-label"
      title="The deployed contracts currently hedge against SimVenue, a simulated venue with an owner-settable funding rate. No live Perpl position exists."
    >
      SIMVENUE — SIMULATED
    </span>
  )
}
