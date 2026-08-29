/**
 * Acceptance sweep for docs.vessel.wtf. Exit 1 on any hard failure.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, relative } from 'node:path'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const DOCS = join(ROOT, 'docs')
const fails = [], warns = []

function walk(d) { const o = []; for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? o.push(...walk(p)) : /\.mdx?$/.test(p) && o.push(p) } return o }
function stripCode(src) { return src.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '') }

const BANNED = [/revolutionary/i, /seamless/i, /\btrustless\b(?!-)/i, /the future of/i, /\bunlock/i, /\bempower/i, /!(?!\[)/]
const files = walk(DOCS)
if (files.length < 41) fails.push(`only ${files.length} pages (expected 41)`)

for (const f of files) {
  const rel = relative(ROOT, f), src = readFileSync(f, 'utf8')
  const end = src.indexOf('\n---', 3), fm = src.startsWith('---') && end > 0 ? src.slice(3, end) : ''
  for (const k of ['title', 'description', 'verified_by', 'verified_at']) if (!new RegExp(`^${k}:`, 'm').test(fm)) fails.push(`${rel}: missing ${k}`)
  const body = src.slice(end + 4)
  const prose = stripCode(body).replace(/<[^>]+>/g, '')
  for (const re of BANNED) { const m = prose.match(re); if (m) fails.push(`${rel}: banned "${m[0]}"`) }
  // MDX hazard: stray braces in prose (outside code and tags)
  const braces = stripCode(body).replace(/<[A-Za-z][^>]*\/?>|<\/[A-Za-z]+>/g, '').match(/[{}]/g)
  if (braces) warns.push(`${rel}: ${braces.length} brace(s) outside code — check JSX validity`)
  if (/uniswap/i.test(src) && /logo/i.test(src) && /\/logos\/uniswap/i.test(src)) fails.push(`${rel}: Uniswap logo reference`)
  if (rel.startsWith('docs/integrations/') && !rel.endsWith('index.mdx')) {
    const heads = [...body.matchAll(/^## (.+)$/gm)].map(m => m[1].trim())
    const want = ['Status', 'What Vessel uses it for', 'What is actually wired today', 'Interface', 'Addresses', 'Verify it yourself', 'Failure mode', 'Links']
    const got = want.filter(w => heads.some(h => h.toLowerCase().startsWith(w.toLowerCase())))
    if (got.length !== 8) fails.push(`${rel}: integration sections ${got.length}/8 (${heads.join(' | ')})`)
  }
  if (rel === 'docs/integrations/perpl.mdx') {
    const firstPara = body.replace(/^\s*(import[^\n]*\n)*/, '').split(/\n\s*\n/).find(p => !/^#|^</.test(p.trim())) || ''
    if (!/SimVenue/.test(firstPara)) fails.push('perpl.mdx: SimVenue not in first paragraph')
  }
  if (/APR/.test(prose) && !/contract parameter/i.test(prose) && !rel.includes('glossary')) warns.push(`${rel}: mentions APR without "contract parameter"`)
}

// L-component keys must exist in the registry (an unknown key renders a gap chip,
// but a missing entry is still a defect — the URL was meant to be verified).
const registry = new Set([...readFileSync(join(ROOT, 'src/lib/links.ts'), 'utf8').matchAll(/^  ([A-Za-z0-9_]+):/gm)].map(m => m[1]))
for (const f of files) {
  const rel = relative(ROOT, f)
  for (const m of readFileSync(f, 'utf8').matchAll(/<L\s+k="([A-Za-z0-9_]+)"/g)) {
    if (!registry.has(m[1])) fails.push(`${rel}: <L k="${m[1]}"> not in links.ts`)
  }
}
for (const p of readdirSync(join(ROOT, 'static/logos'))) if (/uniswap/i.test(p)) fails.push(`static/logos/${p} must not exist`)
if (!existsSync(join(ROOT, 'static/llms.txt'))) warns.push('static/llms.txt not generated yet (prebuild creates it)')

console.log(`pages: ${files.length}`)
for (const w of warns) console.log('WARN', w)
for (const f of fails) console.log('FAIL', f)
console.log(fails.length ? `\n${fails.length} failure(s)` : '\n✓ acceptance sweep passed')
process.exit(fails.length ? 1 : 0)
