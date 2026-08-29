import React from 'react'
import type { ReactNode } from 'react'

/**
 * Renders a value as visibly unverified. Anything on this site that has not
 * been confirmed against a primary source must go through here — a brass chip
 * in production is acceptable; a wrong number is not.
 */
export function Unverified({ children }: { children?: ReactNode }) {
  return (
    <span
      className="chip-unverified"
      title="This value has not been verified against a primary source. It publishes when Gate-0 verification lands."
    >
      {children ? <>{children}&nbsp;</> : null}
      <span className="chip-label">UNVERIFIED — PENDING GATE-0</span>
    </span>
  )
}
