import MDXComponents from '@theme-original/MDXComponents'
import { StatusBadge } from '@site/src/components/StatusBadge'
import { IntegrationCard } from '@site/src/components/IntegrationCard'
import { AddressTable } from '@site/src/components/AddressTable'
import { Unverified } from '@site/src/components/Unverified'
import { VerifiedFrom } from '@site/src/components/VerifiedFrom'
import { Waterfall } from '@site/src/components/Waterfall'
import { RiskCard } from '@site/src/components/RiskCard'
import { AuditBanner } from '@site/src/components/AuditBanner'
import { SimVenueBadge } from '@site/src/components/SimVenueBadge'
import { Hull, Ballast } from '@site/src/components/Tranche'
import { L } from '@site/src/components/L'

/* Registered globally so every MDX page can use them without imports. */
export default {
  ...MDXComponents,
  StatusBadge,
  IntegrationCard,
  AddressTable,
  Unverified,
  VerifiedFrom,
  Waterfall,
  RiskCard,
  AuditBanner,
  SimVenueBadge,
  Hull,
  Ballast,
  L,
}
