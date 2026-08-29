import React from 'react'

/**
 * The audit-status line. Sitewide it renders through the non-closeable
 * announcement bar in docusaurus.config.ts; this component exists for pages
 * that restate it inline (the introduction, the audit-status page).
 */
export function AuditBanner() {
  return (
    <p className="chip-unverified" style={{ fontFamily: 'var(--mono)', fontSize: 13 }}>
      UNAUDITED · TESTNET ONLY — external review gates mainnet. Do not deposit
      anything you cannot lose.
    </p>
  )
}
