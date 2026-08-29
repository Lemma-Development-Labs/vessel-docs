import React from 'react'
import type { ReactNode } from 'react'
import { links, type LinkKey } from '../lib/links'

/**
 * Registry link. Pages never hardcode URLs — they reference src/lib/links.ts
 * through this component: <L k="perplDocs">docs.perpl.xyz</L>.
 *
 * An unknown key renders a visible gap marker rather than throwing. A link we
 * cannot source is a documented gap, the same as any other unverified fact —
 * it must be obvious on the page, not a build crash or a silent omission.
 */
export function L({ k, children }: { k: LinkKey; children?: ReactNode }) {
  const href = links[k]
  if (!href) {
    return (
      <span className="chip-label" title={`No verified URL is registered for "${k}".`}>
        UNVERIFIED LINK — {String(k)}
      </span>
    )
  }
  const external = href.startsWith('http')
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children ?? href.replace(/^https?:\/\//, '')}
    </a>
  )
}
