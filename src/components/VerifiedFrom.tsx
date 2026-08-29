import React from 'react'

/**
 * Footer chip listing the verification sources for a page. Rendered
 * automatically by the DocItem footer from `verified_by` / `verified_at`
 * frontmatter. A page with no sources renders a brass gap notice instead of
 * silence.
 */
export function VerifiedFrom({
  sources,
  verifiedAt,
}: {
  sources?: string[]
  verifiedAt?: string
}) {
  if (!sources || sources.length === 0) {
    return (
      <div className="verified-from">
        <span className="chip-label">NO VERIFICATION SOURCES RECORDED</span>{' '}
        This page has not been through the verification ledger yet.{' '}
        <a href="/resources/verification">How we verify this site →</a>
      </div>
    )
  }
  return (
    <div className="verified-from">
      Verified from: {sources.join(' · ')}
      {verifiedAt ? ` — ${verifiedAt}` : null}
      {' · '}
      <a href="/resources/verification">How we verify this site →</a>
    </div>
  )
}
