// Emits a JSON file tree of source files for the Vercel deploy tool.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, extname } from 'node:path'
const ROOT = process.argv[2], OUT = process.argv[3]
const SKIP = new Set(['node_modules', 'build', '.docusaurus', '.git', '.vercel'])
const BIN = new Set(['.png', '.jpg', '.ico', '.woff', '.woff2', '.zip'])
const files = []
function walk(d) { for (const n of readdirSync(d)) { if (SKIP.has(n)) continue; const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else { const rel = relative(ROOT, p).split('\\').join('/'); const bin = BIN.has(extname(p)); files.push(bin ? { file: rel, data: readFileSync(p).toString('base64'), encoding: 'base64' } : { file: rel, data: readFileSync(p, 'utf8') }) } } }
walk(ROOT)
writeFileSync(OUT, JSON.stringify(files))
console.log(files.length, 'files,', Math.round(readFileSync(OUT).length / 1024), 'KB')
