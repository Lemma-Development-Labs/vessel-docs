/**
 * Build-time verification gate: every docs page must carry
 * title / description / verified_by / verified_at frontmatter.
 * Missing fields emit warnings (the site still builds — the page then renders
 * a visible "no verification sources recorded" chip instead).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, relative } from 'node:path'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const CONTENT = join(ROOT, 'docs')

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (p.endsWith('.mdx') || p.endsWith('.md')) out.push(p)
  }
  return out
}

const problems = []
for (const file of walk(CONTENT)) {
  const src = readFileSync(file, 'utf8')
  const end = src.indexOf('\n---', 3)
  const fm = src.startsWith('---') && end !== -1 ? src.slice(3, end) : ''
  for (const key of ['title', 'description', 'verified_by', 'verified_at']) {
    if (!new RegExp(`^${key}:`, 'm').test(fm)) {
      problems.push(`${relative(ROOT, file)} — missing "${key}"`)
    }
  }
}

if (problems.length > 0) {
  console.warn('\n⚠ verification frontmatter warnings:')
  for (const p of problems) console.warn(`  - ${p}`)
  console.warn('')
} else {
  console.log('✓ every docs page carries title/description/verified_by/verified_at')
}
