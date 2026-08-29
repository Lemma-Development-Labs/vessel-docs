import React from 'react'
import type { ReactNode } from 'react'
import { links, type LinkKey } from '../lib/links'

/**
 * Registry link. Pages never hardcode URLs — they reference src/lib/links.ts
 * through this component: <L k="perplDocs">docs.perpl.xyz</L>.
 */
export function L({ k, children }: { k: LinkKey; children?: ReactNode }) {
  const href = links[k]
  const external = href.startsWith('http')
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children ?? href.replace(/^https?:\/\//, '')}
    </a>
  )
}
