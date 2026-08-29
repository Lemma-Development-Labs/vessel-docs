import React, { useState } from 'react'

type Row = {
  label: string
  address?: string
  explorerHref?: string
  verified: boolean
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="addr-copy"
      aria-label={`Copy ${value}`}
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        })
      }}
    >
      {copied ? 'COPIED' : 'COPY'}
    </button>
  )
}

export function AddressTable({
  network,
  rows,
}: {
  network: 'mainnet' | 'testnet'
  rows: Row[]
}) {
  return (
    <table className="addr-table">
      <thead>
        <tr>
          <th>Contract ({network})</th>
          <th>Address</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(row => (
          <tr key={row.label} className={row.verified ? undefined : 'row-unverified'}>
            <td>{row.label}</td>
            <td className="addr">
              {row.address ?? <span className="chip-label">UNVERIFIED — PENDING GATE-0</span>}
              {row.address && !row.verified ? (
                <>
                  {' '}
                  <span className="chip-label">UNVERIFIED</span>
                </>
              ) : null}
            </td>
            <td>
              {row.address ? <CopyButton value={row.address} /> : null}{' '}
              {row.explorerHref ? (
                <a href={row.explorerHref} target="_blank" rel="noreferrer">
                  Explorer ↗
                </a>
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
