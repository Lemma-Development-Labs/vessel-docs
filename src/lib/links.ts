/**
 * Verified link registry. Never hardcode a URL in page prose — use the
 * <L k="..."> MDX component, which reads from here.
 *
 * Every entry was resolved during the build session recorded in
 * /resources/verification. Entries flagged NOT LIVE there must be rendered
 * with <Unverified> wherever surfaced.
 */
export const links = {
  // Monad
  monad: 'https://monad.xyz',
  monadDocs: 'https://docs.monad.xyz',
  monadNetwork: 'https://docs.monad.xyz/developer-essentials/network-information',
  monadTestnetInfo: 'https://docs.monad.xyz/developer-essentials/testnet',
  monadGasPricing: 'https://docs.monad.xyz/developer-essentials/gas-pricing',
  monadVerifyGuide: 'https://docs.monad.xyz/guides/verify-smart-contract',
  monadToolingInfra: 'https://docs.monad.xyz/tooling-and-infra/',
  monadOracles: 'https://docs.monad.xyz/tooling-and-infra/oracles',
  monadRpcProviders: 'https://docs.monad.xyz/tooling-and-infra/rpc-providers',
  monadBlockExplorers: 'https://docs.monad.xyz/tooling-and-infra/block-explorers',
  monadBrand: 'https://www.monad.xyz/brand-and-media-kit',
  monadFaucet: 'https://faucet.monad.xyz',
  monadTestnetHub: 'https://testnet.monad.xyz',
  monadVision: 'https://monadvision.com',
  monadVisionTestnet: 'https://testnet.monadvision.com',
  monadscan: 'https://monadscan.com',
  monadscanTestnet: 'https://testnet.monadscan.com',
  monadRpc: 'https://rpc.monad.xyz',
  monadTestnetRpc: 'https://testnet-rpc.monad.xyz',
  monadProtocolsRepo: 'https://github.com/monad-crypto/protocols',
  monadTokenList: 'https://github.com/monad-crypto/token-list',
  sourcifyMonad: 'https://sourcify-api-monad.blockvision.org',
  foundryMonadTemplate: 'https://github.com/monad-developers/foundry-monad',
  monadX: 'https://x.com/monad',
  monadDevX: 'https://x.com/monad_dev',

  // MONSKILLS
  monskills: 'https://skills.devnads.com',
  monskillsInstall: 'https://skills.devnads.com/install.md',
  monskillsPrompts: 'https://skills.devnads.com/prompts',
  monskillsRepo: 'https://github.com/therealharpaljadeja/monskills',

  // Perpl
  perpl: 'https://perpl.xyz',
  perplDocs: 'https://docs.perpl.xyz',
  perplApp: 'https://app.perpl.xyz',
  perplNetworks: 'https://docs.perpl.xyz/resources/for-developers/networks-and-configuration',
  perplRest: 'https://docs.perpl.xyz/resources/for-developers/api/rest',
  perplWs: 'https://docs.perpl.xyz/resources/for-developers/api/websocket',
  perplBuilderCodes: 'https://docs.perpl.xyz/resources/for-developers/api/builder-codes',
  perplFees: 'https://docs.perpl.xyz/exchange/fees',
  perplGithub: 'https://github.com/PerplFoundation',
  perplApiDocs: 'https://github.com/PerplFoundation/api-docs',
  perplSdk: 'https://github.com/PerplFoundation/dex-sdk',
  perplDelegated: 'https://github.com/PerplFoundation/delegated-account',
  perplInvairiant: 'https://github.com/PerplFoundation/invairiant',
  perplBrandKit: 'https://aionex.notion.site/perpl-brand-kit',
  perplX: 'https://x.com/perpltrade',

  // Kuru
  kuru: 'https://kuru.io',
  kuruDocs: 'https://docs.kuru.io',
  kuruAddresses: 'https://docs.kuru.io/contracts/Contract-addresses',
  kuruOrderBook: 'https://docs.kuru.io/contracts/OrderBook',
  kuruArchitecture: 'https://docs.kuru.io/contracts/Architecture-overview',
  kuruFlow: 'https://docs.kuru.io/kuru-flow/flow-overview',
  kuruGithub: 'https://github.com/Kuru-Labs',
  kuruX: 'https://x.com/KuruExchange',

  // PuddleSwap (testnet-only V2 fork; addresses are project-published)
  puddleswap: 'https://puddleswap.org',
  puddleswapApp: 'https://app.puddleswap.org',
  puddleswapRepo: 'https://github.com/portdeveloper/puddleswap',
  puddleswapAddresses:
    'https://github.com/portdeveloper/puddleswap/blob/master/config/addresses/10143.json',

  // Specifications (interface citations, not partnerships)
  uniswapV2RouterSpec:
    'https://docs.uniswap.org/contracts/v2/reference/smart-contracts/router-02',
  erc5115: 'https://eips.ethereum.org/EIPS/eip-5115',

  // Pendle
  pendleDocs: 'https://docs.pendle.finance',
  pendleDeployments: 'https://docs.pendle.finance/pendle-v2-dev/Deployments',
  pendleListing: 'https://docs.pendle.finance/pendle-v2-dev/Integration/CommunityListing',
  pendleSY: 'https://docs.pendle.finance/pendle-v2/ProtocolMechanics/YieldTokenization/SY',
  pendleMonadCore:
    'https://github.com/pendle-finance/pendle-core-v2-public/blob/main/deployments/143-core.json',

  // Envio / indexing
  envioDocs: 'https://docs.envio.dev/docs/HyperIndex/envio-cloud-cli',

  // Vessel
  site: 'https://vessel.wtf',
  litepaper: 'https://vessel.wtf/litepaper',
  testnet: 'https://testnet.vessel.wtf', // NOT LIVE as of 2026-08-29 — render with <Unverified>
  vesselGithub: 'https://github.com/Lemma-Development-Labs/vessel',
  vesselX: 'https://x.com/vessel_hq',
  vesselTelegram: 'https://t.me/+Akd24ACXWl5lY2E1',
} as const

export type LinkKey = keyof typeof links
