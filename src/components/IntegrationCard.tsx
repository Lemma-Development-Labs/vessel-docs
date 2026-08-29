import React from 'react'
import { StatusBadge, type Tier } from './StatusBadge'

/**
 * A third-party logo renders only at tier LIVE or IN_PROGRESS. The guard
 * lives here, in code, so no page can accidentally break the rule.
 */
export function IntegrationCard({
  name,
  logo,
  tier,
  role,
  verifyHref,
  docsHref,
}: {
  name: string
  logo?: string
  tier: Tier
  role: string
  verifyHref?: string
  docsHref?: string
}) {
  const logoAllowed = tier === 'LIVE' || tier === 'IN_PROGRESS'
  return (
    <div className="int-card">
      <div className="int-card-head">
        {logoAllowed && logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className={tier === 'IN_PROGRESS' ? 'int-logo grey' : 'int-logo'}
          />
        ) : null}
        <span className="int-name">{name}</span>
        <StatusBadge tier={tier} />
      </div>
      <p className="int-role">{role}</p>
      <div className="int-links">
        {verifyHref ? <a href={verifyHref}>Verify →</a> : null}
        {docsHref ? (
          <a href={docsHref} target="_blank" rel="noreferrer">
            Docs ↗
          </a>
        ) : null}
      </div>
    </div>
  )
}
