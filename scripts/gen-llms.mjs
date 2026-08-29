/**
 * Generates static/llms.txt from the docs tree: one line per page with its
 * title and description, so agents can consume these docs directly.
 */
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, relative } from 'node:path'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const CONTENT = join(ROOT, 'docs')
const BASE = 'https://docs.vessel.wtf'

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (p.endsWith('.mdx') || p.endsWith('.md')) out.push(p)
  }
  return out
}

function fm(src) {
  const end = src.indexOf('\n---', 3)
  return src.startsWith('---') && end !== -1 ? src.slice(3, end) : ''
}

function field(block, key) {
  const m = block.match(new RegExp(`^${key}:\\s*["']?(.+?)["']?\\s*$`, 'm'))
  return m ? m[1] : ''
}

const pages = []
for (const file of walk(CONTENT).sort()) {
  const src = readFileSync(file, 'utf8')
  const block = fm(src)
  const rel = relative(CONTENT, file).replace(/\.(mdx|md)$/, '')
  const slug = field(block, 'slug')
  const route = slug || (rel === 'index' ? '/' : `/${rel.replace(/\/index$/, '')}`)
  pages.push({
    route,
    title: field(block, 'title') || rel,
    description: field(block, 'description'),
  })
}

const lines = [
  '# Vessel Docs',
  '',
  '> Documentation for Vessel, a delta-neutral yield protocol on Monad.',
  '> Vessel is unaudited, testnet-only software. Every load-bearing fact on this',
  '> site is traced to a source in /resources/verification.',
  '',
  '## Pages',
  '',
  ...pages.map(p => `- [${p.title}](${BASE}${p.route}): ${p.description}`),
  '',
]

mkdirSync(join(ROOT, 'static'), { recursive: true })
writeFileSync(join(ROOT, 'static', 'llms.txt'), lines.join('\n'))
console.log(`✓ static/llms.txt written (${pages.length} pages)`)
