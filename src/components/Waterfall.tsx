import React from 'react'

/**
 * The waterfall, both directions. Hairline boxes, steel for Hull, brass for
 * Ballast, funding green never used here — a diagram is not a live value.
 * Two panels that stack on narrow viewports. Figures shown are the
 * litepaper's contract parameters, not performance.
 */

const MONO = 'var(--mono)'

function Box({
  y,
  stroke,
  dashed,
  title,
  sub,
  titleFill,
}: {
  y: number
  stroke: string
  dashed?: boolean
  title: string
  sub?: string
  titleFill?: string
}) {
  return (
    <g>
      <rect
        x="20"
        y={y}
        width="300"
        height="54"
        rx="7"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      <text
        x="170"
        y={sub ? y + 24 : y + 31}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="12"
        fill={titleFill ?? stroke}
      >
        {title}
      </text>
      {sub ? (
        <text
          x="170"
          y={y + 42}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="9.5"
          fill="var(--steel)"
        >
          {sub}
        </text>
      ) : null}
    </g>
  )
}

function Arrow({ from, to }: { from: number; to: number }) {
  return (
    <g stroke="var(--steel)" fill="var(--steel)">
      <line x1="170" y1={from} x2="170" y2={to - 7} strokeWidth="1" />
      <polygon points={`165,${to - 8} 175,${to - 8} 170,${to}`} stroke="none" />
    </g>
  )
}

export function Waterfall() {
  return (
    <div className="waterfall-wrap">
      <figure className="waterfall-panel" style={{ margin: 0 }}>
        <svg
          viewBox="0 0 340 380"
          role="img"
          aria-label="Accrual waterfall: gross funding pays the protocol fee, then Hull's contracted accrual, and the residual flows down into Ballast."
        >
          <text x="20" y="18" fontFamily={MONO} fontSize="11" fill="var(--steel)" letterSpacing="2">
            ACCRUAL · G &gt; 0
          </text>
          <Box y={32} stroke="var(--hairline-2)" titleFill="var(--foam)" title="GROSS FUNDING · G" />
          <Arrow from={86} to={118} />
          <Box
            y={118}
            stroke="var(--hairline-2)"
            titleFill="var(--foam)"
            title="PROTOCOL FEE · 10% OF max(G, 0)"
            sub="HALF TO RESERVE UNTIL 2% TVL TARGET"
          />
          <Arrow from={172} to={204} />
          <Box
            y={204}
            stroke="var(--steel-lt)"
            title="HULL ACCRUAL · A_H = r_H · H · Δt"
            sub="CONTRACTED RATE, NOT PERFORMANCE"
          />
          <Arrow from={258} to={290} />
          <Box y={290} stroke="var(--brass)" title="RESIDUAL → BALLAST" sub="LEVERED, LAST IN LINE FOR PROFIT" />
        </svg>
      </figure>
      <figure className="waterfall-panel" style={{ margin: 0 }}>
        <svg
          viewBox="0 0 340 380"
          role="img"
          aria-label="Shortfall waterfall: losses drain Ballast first, then the Reserve, and only then impair Hull principal — a credit event."
        >
          <text x="20" y="18" fontFamily={MONO} fontSize="11" fill="var(--steel)" letterSpacing="2">
            SHORTFALL · G &lt; A_H
          </text>
          <Box y={32} stroke="var(--brass)" title="SHORTFALL" sub="GROSS FUNDING BELOW HULL ACCRUAL" />
          <Arrow from={86} to={118} />
          <Box y={118} stroke="var(--brass)" title="BALLAST NAV DRAINS FIRST" sub="FIRST LOSS, BY CONSTRUCTION" />
          <Arrow from={172} to={204} />
          <Box
            y={204}
            stroke="var(--hairline-2)"
            titleFill="var(--foam)"
            title="RESERVE DRAWS NEXT"
            sub="TARGET 2% OF TVL"
          />
          <Arrow from={258} to={290} />
          <Box
            y={290}
            stroke="var(--steel-lt)"
            dashed
            title="HULL PRINCIPAL IMPAIRED"
            sub="A CREDIT EVENT — THE LINE THAT MUST HOLD"
          />
        </svg>
      </figure>
    </div>
  )
}
