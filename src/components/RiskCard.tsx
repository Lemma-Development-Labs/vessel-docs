import React from 'react'
import type { ReactNode } from 'react'

export function RiskCard({
  severity,
  title,
  mitigation,
  children,
}: {
  severity: 'low' | 'medium' | 'high'
  title: string
  mitigation?: string
  children?: ReactNode
}) {
  return (
    <div className={`risk-card sev-${severity}`}>
      <p className="risk-title">
        <span className="risk-sev">{severity.toUpperCase()}</span>
        {title}
      </p>
      <div className="risk-body">{children}</div>
      {mitigation ? (
        <p className="risk-mitigation">
          <strong>MITIGATION&nbsp;·&nbsp;</strong>
          {mitigation}
        </p>
      ) : null}
    </div>
  )
}
