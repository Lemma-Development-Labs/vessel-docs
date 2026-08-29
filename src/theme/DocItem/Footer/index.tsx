import React from 'react'
import Footer from '@theme-original/DocItem/Footer'
import type FooterType from '@theme/DocItem/Footer'
import type { WrapperProps } from '@docusaurus/types'
import { useDoc } from '@docusaurus/plugin-content-docs/client'
import { VerifiedFrom } from '@site/src/components/VerifiedFrom'

type Props = WrapperProps<typeof FooterType>

/**
 * Appends the verification-sources chip to every doc page from its
 * frontmatter, so no page can ship without its provenance being visible.
 */
export default function FooterWrapper(props: Props) {
  const { frontMatter } = useDoc()
  const fm = frontMatter as Record<string, unknown>
  return (
    <>
      <VerifiedFrom
        sources={fm.verified_by as string[] | undefined}
        verifiedAt={fm.verified_at as string | undefined}
      />
      <Footer {...props} />
    </>
  )
}
