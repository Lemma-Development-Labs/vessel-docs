import React from 'react'
import type { ReactNode } from 'react'

/** Hull is always steel. */
export function Hull({ children }: { children?: ReactNode }) {
  return <span className="hull">{children ?? 'Hull'}</span>
}

/** Ballast is always brass. */
export function Ballast({ children }: { children?: ReactNode }) {
  return <span className="ballast">{children ?? 'Ballast'}</span>
}
