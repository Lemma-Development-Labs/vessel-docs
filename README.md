# docs.vessel.wtf

Documentation for **Vessel**, a delta-neutral yield protocol on Monad.
Unaudited. Testnet only. External review gates mainnet.

Built with Docusaurus 3. Design tokens are lifted verbatim from
https://vessel.wtf/tokens.css.

## Run

```bash
npm install
npm start      # dev server
npm run build  # runs the frontmatter gate + llms.txt generator, then builds
```

## Verification discipline

Every page carries `verified_by` / `verified_at` frontmatter, rendered in its
footer. Any fact not traced to a source renders the `<Unverified>` chip.
The ledger lives at `/resources/verification`. Logo provenance is recorded in
`static/logos/LOGOS.md`.
