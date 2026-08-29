import { themes as prismThemes } from 'prism-react-renderer'
import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'

const config: Config = {
  title: 'Vessel Docs',
  tagline: 'Delta-neutral yield on Monad. Verifiable every block.',
  favicon: 'favicon.svg',

  url: 'https://docs.vessel.wtf',
  baseUrl: '/',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  // Same font pipeline as vessel.wtf (see /tokens.css on the landing page).
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600&family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@1,6..72,400&display=swap',
  ],
  headTags: [
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
        sitemap: { changefreq: 'weekly' as const },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: false,
        indexPages: false,
        highlightSearchTermsOnTargetPage: false,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    // Permanent audit-status banner: a brand element, not a temporary
    // disclaimer. isCloseable stays false.
    announcementBar: {
      id: 'audit_status',
      content:
        'UNAUDITED · TESTNET ONLY — external review gates mainnet. Do not deposit anything you cannot lose.',
      isCloseable: false,
    },
    navbar: {
      title: 'VESSEL',
      logo: { alt: 'Vessel — the waterline', src: 'img/waterline.svg' },
      items: [
        { to: '/start/quickstart', label: 'Quickstart', position: 'left' },
        { to: '/protocol/waterfall', label: 'Waterfall', position: 'left' },
        { to: '/integrations', label: 'Integrations', position: 'left' },
        { to: '/risk/register', label: 'Risk', position: 'left' },
        { href: 'https://vessel.wtf', label: 'vessel.wtf', position: 'right' },
        {
          href: 'https://github.com/Lemma-Development-Labs/vessel',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Verify',
          items: [
            { label: 'How we verify this site', to: '/resources/verification' },
            { label: 'Verify the hedge yourself', to: '/developers/verify-the-hedge' },
            { label: 'Risk register', to: '/risk/register' },
          ],
        },
        {
          title: 'Protocol',
          items: [
            { label: 'Litepaper', href: 'https://vessel.wtf/litepaper' },
            { label: 'GitHub', href: 'https://github.com/Lemma-Development-Labs/vessel' },
            { label: 'X @vessel_hq', href: 'https://x.com/vessel_hq' },
          ],
        },
        {
          title: 'Monad',
          items: [
            { label: 'monad.xyz', href: 'https://monad.xyz' },
            { label: 'docs.monad.xyz', href: 'https://docs.monad.xyz' },
          ],
        },
      ],
      copyright:
        'All third-party marks are the property of their respective owners. Their appearance here indicates a technical integration at the stated status and does not imply endorsement, partnership, or review of Vessel.<br/>Vessel is unaudited, experimental software on testnet. Nothing on this site is investment advice, an offer of yield, or a statement of expected returns.',
    },
    prism: {
      theme: prismThemes.vsDark,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['solidity', 'bash', 'json', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
}

export default config
